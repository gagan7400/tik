import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { NavLink } from 'react-router-dom';

function CategoryNavigator({ category, redirecturl, data }) {
    return (
        <div className='my-10 flex flex-col gap-10'>
            <h2 className='text-2xl font-medium'>Explore Latest Movies in Indore by {category}</h2>
            <Swiper
                slidesPerView={'auto'}
                spaceBetween={12}
                className="mySwiper genre-swiper w-full"
            >
                {data.map((v, i) => (
                    <SwiperSlide key={i} className="w-auto! ">
                        <NavLink to={`/movies/list/${redirecturl}/${v.lan}`} className=" text-[#131316] flex items-center gap-2 border border-gray-300 px-3 py-2 rounded-2xl 
hover:bg-gray-200 hover:shadow transition text-[12px] font-medium">
                            {v.lan} Movies
                        </NavLink>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default CategoryNavigator
