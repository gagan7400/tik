import React, { useContext, useEffect, useState } from 'react'
import { moviecontext } from '../App'
import MovieCard from './MovieCard.jsx';
import axios from 'axios';

function Movie() {
  let { Mov, setMovie } = useContext(moviecontext)
  const [releasedmovies, setReleasedMovies] = useState([]);
  useEffect(() => {
    setReleasedMovies(Mov.filter(movie => movie.released !== false));
  }, [Mov]);
  const [filter, setfilter] = useState({ langauage: null, category: null })
  let FilterMovie = async () => {
    try {
      let { data } = await axios(`http://localhost:4000/api/movie/filtermovie-query/?langauage=${filter.langauage}&category=${filter.category}`)
      const releasedOnly = data.data.filter(
        movie => movie.released !== false
      );
      setReleasedMovies(releasedOnly)
    } catch (error) {
      console.log(error)
    }
  }
 
  useEffect(() => {
    FilterMovie()
  }, [filter])
  return (
    <div className='py-5'>
      <div className='flex justify-between w-full'>
        <h2 className='text-2xl font-medium'>Now Showing</h2>
      </div>
      <div className="flex overflow-x-scroll md:overflow-hidden gap-3 py-2  my-5">

        <button className="px-4 py-2  border border-gray-300 rounded-xl hover:bg-gray-200 transition">
          Filter
        </button>

        <button onClick={() => {
          setfilter({ ...filter, langauage: "English" })

        }} className="px-4 py-2  border border-gray-300 rounded-xl hover:bg-gray-200 transition">
          English
        </button>

        <button onClick={() => {
          setfilter({ ...filter, langauage: "Hindi" })

        }} className="px-4 py-2  border border-gray-300 rounded-xl hover:bg-gray-200 transition">
          Hindi
        </button>

        <button onClick={() => {
          setfilter({ ...filter, category: "action" })

        }} className="px-4 py-2  border border-gray-300 rounded-xl hover:bg-gray-200 transition">
          Action
        </button>

        <button onClick={() => {
          setfilter({ ...filter, category: "biography" })

        }} className="px-4 py-2  border border-gray-300 rounded-xl hover:bg-gray-200 transition">
          Biography
        </button>

        <button className="px-4 py-2  border border-gray-300 rounded-xl hover:bg-gray-200 transition">
          3D
        </button>
      </div>
      <div className="grid gap-x-3 md:gap-x-4 grid-cols-2 gap-y-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center lg:justify-items-start px-3 sm:px-0">
            
        {
          releasedmovies.map((v, i) => {
            return (
              <MovieCard movie={v} key={i} />
            )
          })
        }
      </div>
    </div>
  )
}

export default Movie
