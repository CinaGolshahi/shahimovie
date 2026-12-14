import { Analytics } from "@vercel/analytics/react";
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/layout/footer";
import Header from "./components/layout/header";
import MobileNavbar from "./components/layout/mobile-navbar";

const Home = lazy(() => import("./pages/home"));
const MoviesPage = lazy(() => import("./pages/movies"));
const MovieDetails = lazy(() => import("./pages/movie-details"));
const ShowsPage = lazy(() => import("./pages/shows"));
const ShowDetails = lazy(() => import("./pages/show-details"));
const ArtistsPage = lazy(() => import("./pages/artists"));
const ArtistDetails = lazy(() => import("./pages/artist-details"));
const SearchPage = lazy(() => import("./pages/search"));
const NotFoundPage = lazy(() => import("./pages/not-found"));

const App = () => {
  return (
    <div className="pbs-10 xl:pbs-20">
      <Header />
      <MobileNavbar />

      <main>
        <Suspense fallback={<p>Loading...</p>}>
          <Routes>
            <Route path="*" element={<NotFoundPage />} />

            <Route path="/" element={<Home />} />

            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/movie/:id" element={<MovieDetails />} />

            <Route path="/shows" element={<ShowsPage />} />
            <Route path="/show/:id" element={<ShowDetails />} />

            <Route path="/artists" element={<ArtistsPage />} />
            <Route path="/artist/:id" element={<ArtistDetails />} />

            <Route path="/search/:search" element={<SearchPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <Analytics />
    </div>
  );
};

export default App;
