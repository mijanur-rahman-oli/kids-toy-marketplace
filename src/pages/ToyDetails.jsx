import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { toast } from "react-toastify";
import { FaStar } from "react-icons/fa";

const ToyDetails = () => {
  const { toyId } = useParams();
  const [toy, setToy] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });


  useEffect(() => {
    fetch("/kidsToys.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedToy = data.find((item) => item.toyId === parseInt(toyId));
        setToy(selectedToy);
      })
      .catch(() => {
        toast.error("Failed to load toy details!");
      });
  }, [toyId]);

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.warn("Please fill out all fields!");
      return;
    }
    toast.success(`🎉 Thanks, ${formData.name}! You'll get the toy soon!`, {
      position: "top-center",
      autoClose: 3000,
      theme: "colored",
    });
    setFormData({ name: "", email: "" });
  };

  if (!toy) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-200 via-purple-400 to-purple-600 text-white">
        <p className="text-2xl animate-pulse">Loading toy details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-4xl w-full flex flex-col md:flex-row gap-8 items-center">
        <img
          src={toy.pictureURL}
          alt={toy.toyName}
          className="w-72 h-72 object-cover rounded-2xl shadow-lg"
        />

        <div className="flex-1 text-gray-800">
          <h1 className="text-3xl font-bold text-purple-700 mb-3">{toy.toyName}</h1>
          <p className="text-gray-600 mb-3">{toy.description}</p>

          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Seller:</span> {toy.sellerName}</p>
            <p><span className="font-semibold">Email:</span> {toy.sellerEmail}</p>
            <p><span className="font-semibold">Category:</span> {toy.subCategory}</p>
            <p><span className="font-semibold">Available:</span> {toy.availableQuantity} pcs</p>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <p className="text-lg font-semibold text-green-600">${toy.price}</p>
            <p className="flex items-center text-yellow-500">
              <FaStar className="mr-1" /> {toy.rating}
            </p>
          </div>

       
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <h2 className="text-xl font-semibold text-purple-700">Try Now Toy 🎯</h2>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input input-bordered w-full border-gray-300 focus:ring-2 focus:ring-purple-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input input-bordered w-full border-gray-300 focus:ring-2 focus:ring-purple-400"
            />

            <button
              type="submit"
              className="btn btn-accent w-full bg-purple-500 text-white font-semibold hover:bg-purple-600 transition"
            >
              Try Now
            </button>
          </form>

          <div className="mt-6">
            <Link
              to="/"
              className="bg-purple-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-purple-600 transition"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyDetails;