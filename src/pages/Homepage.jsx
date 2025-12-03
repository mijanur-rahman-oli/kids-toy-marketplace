import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";
import { toast } from "react-toastify";
import Slider from "../components/Slider";
import ToyCard from "../components/ToyCard";

const Homepage = () => {
  const [toys, setToys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/kidsToys.json")
      .then((res) => res.json())
      .then((data) => {
        setToys(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load toys:", err);
        setLoading(false);
      });
  }, []);

  const topCategoryToys = toys.slice(0, 6);
  const upcomingToys = toys.slice(6, 14);

  
  const SkeletonCard = () => (
    <div className="bg-white rounded-xl shadow-md p-4 animate-pulse">
      <div className="h-40 bg-gray-300 rounded-md mb-3"></div>
      <div className="h-5 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  );

  return (
    <div className="bg-gradient-to-b from-purple-100 to-pink-50 min-h-screen py-10">
      
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-purple-600 mb-3 animate-bounce">
          Toytopia Kids Zone
        </h1>
        <p className="text-gray-700 max-w-xl mx-auto">
          Discover a world of fun and imagination! Browse through our best
          educational, creative, and exciting toys for kids of all ages.
        </p>
      </div>

      <Slider />

      <section className="mt-20">
        <h2 className="text-gray-800 font-bold text-2xl text-center mb-8">
          Top Category
        </h2>
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-6 px-6">
          {loading
            ? Array(8)
              .fill(0)
              .map((_, i) => <SkeletonCard key={i} />)
            : upcomingToys.map((toy) => (
              <ToyCard key={toy.toyId} toy={toy} />
            ))}
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Promise to You</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">100% Safe Toys</h3>
              <p className="text-gray-600">Every toy rigorously tested to meet the highest safety standards.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎓</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Educational Fun</h3>
              <p className="text-gray-600">STEM toys, books, and games that build skills while they play.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Eco-Friendly</h3>
              <p className="text-gray-600">Sustainable materials and packaging that care for our planet.</p>
            </div>
          </div>
        </div>
      </section>


      <section className="mt-10 w-8/12 mx-auto">
        <h2 className="text-gray-800 font-bold text-3xl text-center mb-8">
          Q&A
        </h2>
        <div>
          <div className="collapse bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-1" defaultChecked />
            <div className="collapse-title font-semibold">
              How do I create an account?
            </div>
            <div className="collapse-content text-sm">
              Click the "Sign Up" button in the top right corner and follow the
              registration process.
            </div>
          </div>
          <div className="collapse bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-1" />
            <div className="collapse-title font-semibold">
              I forgot my password. What should I do?
            </div>
            <div className="collapse-content text-sm">
              Click on "Forgot Password" on the login page and follow the
              instructions sent to your email.
            </div>
          </div>
          <div className="collapse bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-1" />
            <div className="collapse-title font-semibold">
              How can I buy a toy?
            </div>
            <div className="collapse-content text-sm">
              Simply choose your toy, add it to the cart, and complete the checkout process to place your order.
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Homepage;
