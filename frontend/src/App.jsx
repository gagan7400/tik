import React, { createContext, useEffect, useState } from 'react'
import Navbar from './Layout/Navbar.jsx'
import Footer from './Layout/Footer.jsx'
import Upcoming from './pages/Upcoming_movie_inner.jsx'
import Home from './pages/Home.jsx'
import Ineerpage from './pages/MovieDetailsPage.jsx'
import { BrowserRouter, Route, Router, Routes, useLocation } from 'react-router-dom'
import History from './pages/History.jsx'
import Theaters from './pages/Theaters.jsx'
import MovieList from './pages/MovieList.jsx'

import AllMovies from './pages/AllMovies.jsx'
import AllTheaters from './pages/AllTheaters.jsx'
// admin files
import AddMovie from './admin/AddMovie.jsx'
import AddTheatres from './admin/AddTheatres.jsx'
import AllTheatresadmin from './admin/AllTheatres.jsx'
import AllMoviesadmin from './admin/AllMovies.jsx'
import CreateShow from './admin/CreateShow.jsx'
import Dashboard from './admin/Dashboard.jsx'
import Dash from './admin/Dash.jsx'
import LoginAdmin from './admin/LoginAdmin.jsx'
import ProtectedRoute from './admin/ProtectedRoute.jsx'
import Error from './pages/Error.jsx'
import Nav from './Layout/Nav.jsx'
export const theatrescontext = createContext();
export const moviecontext = createContext();

function App() {
  let location = useLocation();
  const [Mov, setMovie] = useState([]);
  const fetchMovies = async () => {
    const res = await fetch("http://localhost:4000/api/movie/getmovies");
    const data = await res.json();
    setMovie(data.data);
  };
  useEffect(() => {
    fetchMovies();
  }, []);
  let [theatres, setTheatres] = useState([])
  const fetchTheatres = async () => {
    const res = await fetch("http://localhost:4000/api/theatres/gettheatres")
    const data = await res.json();
    setTheatres(data.data)
  };
  useEffect(() => {
    fetchTheatres();
  }, [])
  let pathname = location.pathname
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <moviecontext.Provider value={{ Mov, setMovie }}>
        <theatrescontext.Provider value={{ theatres, setTheatres }}>
          {!pathname.includes("dashboard") && <Navbar />}
          {/* <Nav/> */}
          <Routes>
            <Route path='/' element={<Home />}> </Route>
            <Route path='/history' element={<History />}></Route>
            <Route path='/movies' element={<AllMovies />}></Route>
            <Route path='/theatres' element={<AllTheaters />}></Route>
            <Route path='/upcoming' element={<Upcoming />}></Route>
            <Route path='/movies/:name' element={<Ineerpage />}></Route>
            <Route path='/theatre/list/:name' element={<Theaters />}></Route>
            <Route path='/movies/list/:key/:value' element={<MovieList />}></Route>
            <Route path='/loginadmin' element={<LoginAdmin />}></Route>
            <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
              <Route index element={<Dash />}></Route>
              <Route path="addmovie" element={<AddMovie />}></Route>
              <Route path="addtheatre" element={<AddTheatres />}></Route>
              <Route path="alltheatres" element={<AllTheatresadmin />}></Route>
              <Route path="allmovies" element={<AllMoviesadmin />}></Route>
              <Route path="createshow" element={<CreateShow />}></Route>
            </Route>
            <Route path='*' element={<Error />}></Route>
          </Routes>
          {!(pathname.includes("dashboard") || pathname.includes("history")) && <Footer />}
        </theatrescontext.Provider>
      </moviecontext.Provider>
    </>
  )
}

export default App
