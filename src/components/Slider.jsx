
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slider = () => {
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch("/kidsToys.json")
      .then((res) => res.json())
      .then((data) => setToys(data.slice(0, 8)))
      .catch((err) => console.error("Failed to load slider toys:", err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto mb-16 px-4">
    
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {toys.map((toy) => (
          <SwiperSlide key={toy.toyId}>
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300">
              <img
                src={toy.pictureURL}
                alt={toy.toyName}
                className="w-full h-52 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-purple-600 truncate">
                  {toy.toyName}
                </h3>
                <p className="text-sm text-gray-500">{toy.subCategory}</p>
                <p className="text-green-600 font-bold mt-1">${toy.price}</p>
                <p className="text-yellow-500 text-sm">⭐ {toy.rating}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
