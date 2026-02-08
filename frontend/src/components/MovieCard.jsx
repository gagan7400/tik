import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function MovieCard({ movie }) {
    let navigate = useNavigate();
    return (
        <>
                <div className="w-full h-full item-cards">
                    <a href="/movies/border-2-movie-detail-174744" className=" h-full min-h-[282px]  md:min-h-[522px] mx-0 sm:mx-0 min-w-[164px] max-w-[346px] md:min-w-[328px] lg:min-w-[296px] md:max-w-[500px] flex flex-col items-center border-gray-200 border-solid border  rounded-2xl">
                        <div className="relative h-auto w-auto">
                            <img src={movie.poster.url} alt={movie.title} className="min-h-[218px] md:min-h-[420px] rounded-t-2xl max-w-full min-w-full" />
                        </div>
                        <div className="  w-full p-3 flex flex-col self-start items-start gap-0.5 pl-3 relative" >
                            <span className="text-quaternary text-sm font-medium">
                            </span>
                            <h5 className="tracking-tight text-lg font-semibold overflow-hidden whitespace-normal line-clamp-2 text-primary my-0" style={{ lineHeight: "22px" }}>{movie.name}</h5>
                            <span className="text-tertiary text-sm font-medium overflow-hidden whitespace-normal line-clamp-1">{movie.genre} • {movie.langauage.slice(0,1).join(" ")}</span>
                        </div>
                    </a>
                </div>             
             
            </>
            )
}
