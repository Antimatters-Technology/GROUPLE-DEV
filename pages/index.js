import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [startups, setStartups] = useState([]);

  const handleSearch = async () => {
    const res = await fetch(`/api/search?q=${query}`);
    const data = await res.json();
    setStartups(data);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-6">🚀 Startup Marketplace</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search AI startups, fintech, healthtech..."
          className="w-1/2 p-3 border rounded-l-lg"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="p-3 bg-blue-600 text-white rounded-r-lg" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {startups.length > 0 ? (
          startups.map((startup, index) => (
            <div key={index} className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
              <h2 className="text-2xl font-semibold">{startup.name}</h2>
              <p className="text-gray-600">{startup.description}</p>
              <p className="text-sm text-gray-500">Industry: {startup.industry}</p>
              <p className="text-sm text-gray-500">Funding Stage: {startup.fundingStage}</p>
              <a href={startup.website} className="text-blue-500 hover:underline">🌍 Visit Website</a>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No startups found. Try searching for something different.</p>
        )}
      </div>
    </div>
  );
}
