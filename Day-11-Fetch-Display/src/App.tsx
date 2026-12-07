
import { useState } from "react";
import useFetch from "./hooks/useFetch";
import HotelList from "./components/HotelList";
import HotelSkeleton from "./components/HotelSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import type { Hotel } from "./types";
import "./App.css";

const API_URL = "/hotels.json";

function App() {
  const { data, loading, error, retry } = useFetch<Hotel[]>(API_URL);
  const [search, setSearch] = useState("");

  const hotels = data ?? [];

  const filteredHotels = hotels.filter(
    (hotel) =>
      hotel.hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.hotel.location.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleClearFilters = () => {
    setSearch("");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          Stay<span>Finder.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#hotels">Explore Hotels</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <span className="hero-label">Discover India · Stay in Style</span>

        <h1>Find your perfect escape.</h1>

        <p>
          Discover beautiful stays, unforgettable destinations and
          exceptional hospitality across India.
        </p>
      </section>

      <main id="hotels">
        <div className="section-heading">
          <h2>Explore our stays</h2>
          <p>Handpicked stays for your next memorable journey.</p>
        </div>

        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search hotels or destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search hotels or destinations"
          />
        </div>

        {loading ? (
          <div className="hotel-grid">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <HotelSkeleton key={item} />
            ))}
          </div>
        ) : error ? (
          <ErrorMessage message={error} onRetry={retry} />
        ) : (
          <HotelList
            hotels={filteredHotels}
            onClearFilters={handleClearFilters}
          />
        )}
      </main>

      <footer id="about">
        <p>© 2026 StayFinder. Discover your next destination.</p>
      </footer>
    </div>
  );
}

export default App;
