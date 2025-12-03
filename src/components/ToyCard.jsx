import React from 'react'
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const ToyCard = ({ toy }) => {
  return (
    <div className="bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-2xl p-4 flex flex-col">
      <figure className="w-full h-48 overflow-hidden rounded-xl">
        <img
          src={toy.pictureURL}
          alt={toy.toyName}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </figure>

      <div className="mt-4 flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-bold text-purple-700">{toy.toyName}</h2>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
            {toy.description}
          </p>
        </div>

        <div className="mt-3 space-y-1">
          <p className="font-semibold text-gray-800">
            Price: <span className="text-green-600">${toy.price}</span>
          </p>
          <p className="flex items-center text-sm text-yellow-500">
            <FaStar className="mr-1" /> {toy.rating}
          </p>
          <p className="text-xs text-gray-500">Category: {toy.subCategory}</p>
        </div>
        

        <div className="mt-4">
          <Link
            to={`/toydetails/${toy.toyId}`}
            className="bg-purple-500 text-white text-sm font-semibold px-3 py-2 rounded-lg hover:bg-purple-600 transition"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToyCard
