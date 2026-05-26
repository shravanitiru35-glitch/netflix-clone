import { useState } from "react";

import Row from "../components/Row";
import requests from "../api/tmdb";

import SearchBar from "../components/SearchBar";
import SearchResults from "../components/SearchResults";

import MyListRow from "../components/MyListRow";
import ContinueWatchingRow from "../components/ContinueWatchingRow";

import HeroBanner from "../components/HeroBanner";

const BrowsePage = () => {
  const profile = JSON.parse(
    localStorage.getItem("selectedProfile") || "{}"
  );

  console.log("🔥 PROFILE DEBUG:", profile);

  const [searchResults, setSearchResults] = useState<any[]>([]);

  return (
    <div>
      {/* NAVBAR */}
      <div className="navbar">
        <div className="netflix-logo">NETFLIX</div>

        <div className="profile">
          <img
            src={profile.avatar || ""}
            alt={profile.name || "profile"}
          />
          <span>{profile.name || "Guest"}</span>
        </div>
      </div>

      {/* SEARCH */}
      <SearchBar setSearchResults={setSearchResults} />

      {searchResults.length > 0 && (
        <SearchResults movies={searchResults} />
      )}

      {/* HERO */}
      <HeroBanner />

      {/* FEATURE ROWS */}
      <MyListRow />
      <ContinueWatchingRow />

      <Row
        title="Trending Now"
        fetchUrl={requests.fetchTrending}
      />

      <Row
        title="Netflix Originals"
        fetchUrl={requests.fetchNetflixOriginals}
      />

      <Row
        title="Top Rated"
        fetchUrl={requests.fetchTopRated}
      />

      <Row
        title="Action Movies"
        fetchUrl={requests.fetchActionMovies}
      />

      <Row
        title="Comedy Movies"
        fetchUrl={requests.fetchComedyMovies}
      />

      <Row
        title="Horror Movies"
        fetchUrl={requests.fetchHorrorMovies}
      />
    </div>
  );
};

export default BrowsePage;