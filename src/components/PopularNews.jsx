import React, { useState, useEffect } from 'react';

function PopularNews() {
  const [popularNews, setPopularNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPopularNews = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?country=us&pageSize=6&apiKey=621506eb9f4d40ffb3b8a71e808c2022`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch popular news.');
      }
      const result = await response.json();
      setPopularNews(result.articles || []);
    } catch (err) {
      setError(err.message);
      setPopularNews([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPopularNews();
  }, []);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-blue-700 mb-6">
          Popular News
        </h2>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <p className="text-center text-red-500 py-8 bg-red-50 p-4 rounded-lg">
            {error}
          </p>
        ) : popularNews.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popularNews.map((article, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {article.description}
                  </p>
                  <div className="mt-auto">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm font-medium"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">
            No popular news available at the moment.
          </p>
        )}
      </div>
    </section>
  );
}

export default PopularNews;