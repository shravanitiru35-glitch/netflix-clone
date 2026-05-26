import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProfilePage from "./pages/ProfilePage";
import PinLockPage from "./pages/PinLockPage";
import BrowsePage from "./pages/BrowsePage";
import MovieDetailPage from "./pages/MovieDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PROFILE */}
        <Route path="/" element={<ProfilePage />} />

        {/* PIN */}
        <Route path="/pin" element={<PinLockPage />} />

        {/* HOME BROWSE */}
        <Route path="/browse" element={<BrowsePage />} />

        {/* MOVIE DETAIL PAGE */}
        <Route path="/movie/:id" element={<MovieDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;