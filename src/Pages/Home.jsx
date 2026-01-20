import React, { useEffect, useState } from "react";

const Home = () => {
  const [news, setNews] = useState([]);
  const [country, setCountry] = useState("us");
  const [category, setCategory] = useState("general");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(""); // Date এর জন্য নতুন স্টেট

  useEffect(() => {
    setLoading(true);
    // Date filter থাকলে URL এ যুক্ত হবে (everything endpoint এ date ভালো কাজ করে, headlines এ optional)
    const dateParam = date ? `&from=${date}` : "";

    fetch(
      `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&language=${language}${dateParam}&apiKey=00b533cd28a745838f80a0254d463062`,
    )
      .then((res) => res.json())
      .then((data) => {
        const fetchedNews = data.articles || [];
        setNews(fetchedNews);
        setLoading(false);

        if (fetchedNews.length > 0) {
          fetch("http://localhost:3000/news", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
              fetchedNews.map((article) => ({
                title: article.title,
                description: article.description,
                urlToImage: article.urlToImage,
                url: article.url,
                source: article.source.name,
                category: category,
                Language: language,
                publishedAt: article.publishedAt,
              })),
            ),
          })
            .then((res) => res.json())
            .then((msg) => console.log("Saved to DB:", msg))
            .catch((err) => console.log("DB Save Error:", err));
        }
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [country, category, language, date]); // date ও ডিপেন্ডেন্সিতে যুক্ত হলো

  return (
    <div className="p-5 container mx-auto">
      {/* ফিল্টার সেকশন */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-base-200 p-6 rounded-2xl shadow-md mb-10">
        {/* Language */}
        <div className="form-control">
          <label className="label font-bold text-sm">Language</label>
          <select
            className="select select-bordered"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
        </div>

        {/* Country */}
        <div className="form-control">
          <label className="label font-bold text-sm">Country</label>
          <select
            className="select select-bordered"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="us">USA</option>
            <option value="in">India</option>
            <option value="ca">Canada</option>
            <option value="gb">UK</option>
          </select>
        </div>

        {/* Category */}
        <div className="form-control">
          <label className="label font-bold text-sm">Category</label>
          <select
            className="select select-bordered"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="general">General</option>
            <option value="business">Business</option>
            <option value="technology">Technology</option>
            <option value="sports">Sports</option>
            <option value="health">Health</option>
          </select>
        </div>

        {/* Date Filter - নতুন */}
        <div className="form-control">
          <label className="label font-bold text-sm">From Date</label>
          <input
            type="date"
            className="input input-bordered"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      {/* নিউজ গ্রিড */}
      <div>
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh]">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 font-semibold italic">Fetching latest news...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {news.length > 0 ? (
              news.map((article, index) => (
                <div
                  key={index}
                  className="card bg-base-100 shadow-xl border border-gray-100 hover:shadow-2xl transition-all"
                >
                  <figure className="h-48 overflow-hidden">
                    <img
                      src={
                        article.urlToImage ||
                        "https://via.placeholder.com/300x200?text=No+Image"
                      }
                      alt="news"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                  <div className="card-body p-4">
                    <h2 className="card-title text-sm font-bold line-clamp-2">
                      {article.title}
                    </h2>
                    <p className="text-xs line-clamp-3 my-2 text-gray-600">
                      {article.description}
                    </p>
                    <div className="card-actions justify-end mt-2">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-xs btn-primary"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-gray-50 rounded-xl">
                <p className="font-bold text-gray-400 text-xl">
                  No news found for this selection
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
