
import "./App.css";
import { useState } from "react";

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a movie name");
      setResult([]);
      return;
    }

    let apikey = "3cbbace7";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try {
      setLoading(true);
      setError("");
      setResult([]);

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "True") {
        setResult(data.Search);
      } else {
        setError(data.Error);
      }
    } 
    catch (err) {
      setError("Something went wrong");
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Enter movie name"
        />

        <button type="submit">Search</button>
      </form>

      {loading && <h3>Loading...</h3>}

      {error && <h3>{error}</h3>}

      <div className="movie-list">
        {result.map((val) => (
          <div className="movie" key={val.imdbID}>
            <img
              src={val.Poster !== "N/A" ? val.Poster : ""}
              alt={val.Title}
            />

            <h2>{val.Title}</h2>
            <p>{val.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
