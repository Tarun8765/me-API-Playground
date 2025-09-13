import { useState } from "react";
export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);

  const handleSearch = () => {
    fetch(`http://localhost:5000/api/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => setResults(data));
  };
  return (
    <div className="p-4 border">
      <label htmlFor="">
        <h2>Skill:</h2>
      </label>
      <input
        type="text"
        className="border p-2 rounded m-2"
        placeholder="Search here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        onClick={handleSearch}
        className="ml-2 px-4 py-2 bg-blue-600 text-white"
      >
        Search
      </button>

      {results && (
        <div className="mt-4">
          <h2 className="font-semibold">Skills</h2>
          <ul>
            {results.skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
          <h2 className="font-semibold mt-2">Projects</h2>
          <ul>
            {results?.projects?.map((p, i) => (
              <li key={i}>{p.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
