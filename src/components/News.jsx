import React, { useState, useEffect } from 'react';

function News() {
  const [news, setNews] = useState([]);
  const [query, setQuery] = useState('world');
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const api = async (q) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${q}&apiKey=621506eb9f4d40ffb3b8a71e808c2022`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch news. Please try again.');
      }
      const result = await response.json();
      setNews(result.articles || []);
    } catch (err) {
      setError(err.message);
      setNews([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      api(query);
    }
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setQuery(searchTerm);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        News Explorer
      </h1>
      <form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-12"
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search news (e.g. bitcoin, apple, sports)"
          className="w-full sm:w-96 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
        >
          Search
        </button>
      </form>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Popular News
      </h2>
      <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <div className="col-span-full flex justify-center items-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <p className="text-center text-red-600 col-span-full">
            {error}
          </p>
        ) : news.length > 0 ? (
          news.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              {article.urlToImage && (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  {article.title}
                </h2>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {article.description}
                </p>
                <div className="mt-auto">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                  >
                    Read More →
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full">
            No articles found. Try another keyword.
          </p>
        )}
      </div>
    </div>
  );
}

export default News;