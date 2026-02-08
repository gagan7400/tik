import React, { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useContext } from 'react'
import { moviecontext, theatrescontext } from '../App';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

function Nav() {
    const [dilogvalue, setDilogvalue] = useState({ open: false, value: "" })
    const [search, setSearch] = useState(false)
    const [profile, setProfile] = useState(false)
    let [showMenu, setshowMenu] = useState(false)
    let { Mov } = useContext(moviecontext)
    let { theatres } = useContext(theatrescontext)
    const navigate = useNavigate();
    return (
        <div className='sticky top-0 z-40 bg-white' >
            <nav className=" top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 shadow-md border-b border-gray-200">
                <div className=" max-w-10xl mx-auto flex items-center justify-between py-2 px-3 sm:px-8">
                    <div className="text-amber-800 text-lg font-extrabold cursor-pointer  transition" onClick={() => navigate("/")}>
                        <p>Ticket Wala | Indore</p>
                    </div>
                    <div className="hidden z-100 md:flex items-center gap-10 text-lg font-medium text-gray-700" >
                        <NavLink to="/" className="hover:text-amber-700 transition text-xs">Home</NavLink>
                        <button className="hover:text-amber-700 cursor-pointer text-xs" onMouseEnter={() => setDilogvalue({ open: true, value: "movies" })} >   Movies </button>
                        <button className="hover:text-amber-700 cursor-pointer text-xs" onMouseEnter={() => setDilogvalue({ open: true, value: "theatres" })} >   Theatres  </button>
                        <button className="hover:text-amber-700 z-100 cursor-pointer transition text-xs" onClick={ordercheck}>Orders</button>
                    </div>
                    <div className="hidden sm:flex items-center gap-5">
                        <input type="search" placeholder="🔍 Search movies or cinemas" onClick={() => setSearch(true)} className="border   border-gray-300 pl-4 lg:px-4 py-2 rounded-lg shadow-sm focus:ring-2 text-xs focus:ring-amber-500 focus:outline-none w-12 lg:w-65 xl:w-72 "
                        />
                        <div className="w-11 h-11 rounded-full flex bg-gray-200  justify-center items-center text-2xl cursor-pointer hover:bg-gray-300 transition" onClick={() => setProfile(true)}>🧑🏻 </div>
                    </div>
                    <div className="flex items-center gap-4 sm:hidden">
                        <input type="search" placeholder="🔍" onClick={() => setSearch(true)} className="border border-gray-300 py-1 flex lg:hidden rounded-lg shadow-sm text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none w-9 pl-2" />
                        <div className="text-2xl flex sm:hidden " onClick={(e) => { e.stopPropagation(); setshowMenu(!showMenu); }} >
                            {!showMenu ? <IoMdMenu /> : <IoClose />}
                        </div>
                        <div className={`absolute right-3 top-16 w-32 rounded-xl bg-gray-500 text-white transition-all duration-300 ${showMenu ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>
                            <div className="flex flex-col gap-2 p-3 items-center text-sm">
                                <NavLink to="/" className="hover:text-amber-300">Home</NavLink>
                                <button className="hover:text-amber-300" onMouseEnter={() => { setDilogvalue({ ...dilogvalue, open: true, value: "movies" }); }}>Movies</button>
                                <button className="hover:text-amber-300" onMouseEnter={() => { setDilogvalue({ ...dilogvalue, open: true, value: "theatres" }); }}>Theatres</button>
                                <button className="hover:text-amber-300" onClick={ordercheck}>Orders</button>
                                <div className="cursor-pointer hover:text-amber-300" onClick={() => setProfile(true)}>Profile</div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* movies */}
            <Dialog open={dilogvalue.open} onClose={() => { setDilogvalue({ ...dilogvalue, open: false }); }} className="relative z-10 transition-all border bg-red-500 duration-500">
                <div className={`fixed backdrop-blur-md border inset-0 flex my-20 justify-center p-4 h-fit ${dilogvalue.open ? "pointer-events-auto" : "pointer-events-none"}`}>
                    <div>
                        {dilogvalue.value == "movies" ? <DialogPanel className="bg-white rounded-lg w-screen max-w-4xl p-6">
                            <DialogTitle className="text-xl font-bold mb-4">Now Playing</DialogTitle>
                            <div className="flex flex-wrap gap-4 ">
                                {Mov.map((v, i) => {
                                    return (
                                        <div className="flex w-[45%] gap-3 items-center cursor-pointer" onClick={() => { setDilogvalue({ ...dilogvalue, open: false }); navigate(`/movies/${v.encodeName}`) }}>
                                            <img src={v.poster.url} alt="Teri Ishk Mein" className="w-10 rounded size-fit h-10" />
                                            <div>
                                                <p className="font-medium text-sm">{v.name}</p>
                                                <span className='text-xs font-light'>{v.genre} , {v.langauage}</span>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </DialogPanel>
                            :
                            <DialogPanel className="bg-white rounded-lg w-screen max-w-4xl p-6">
                                <DialogTitle className="text-xl font-bold mb-4">Theatres </DialogTitle>
                                <div className="flex flex-wrap  gap-x-10 gap-y-7 justify-between">
                                    {theatres.map((v, i) => {
                                        return (
                                            <div className='w-[45%]'>
                                                <p className='mb-1 text-[11px] font-medium'> {v.name},{v.location},{v.city}</p>
                                                <hr className='text-gray-300' />
                                            </div>
                                        )
                                    })}
                                </div>
                            </DialogPanel>}
                    </div>
                </div>
            </Dialog>
        </div>
    )
}


export default Nav