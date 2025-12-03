import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import ToyCard from "../components/ToyCard";

const AllItems = () => {
  const [toys, setToys] = useState([]);
  const [filteredToys, setFilteredToys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  useEffect(() => {
    fetch("/kidsToys.json")
      .then((res) => res.json())
      .then((data) => {
        setToys(data);
        setFilteredToys(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load toys:", err);
        setLoading(false);
      });
  }, []);

  // Filter toys based on search, category, and price
  useEffect(() => {
    let result = [...toys];

    // Search filter
    if (searchTerm) {
      result = result.filter((toy) =>
        toy.toyName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((toy) => toy.subCategory === selectedCategory);
    }

    // Price range filter
    if (priceRange !== "All") {
      result = result.filter((toy) => {
        const price = parseFloat(toy.price);
        if (priceRange === "0-20") return price <= 20;
        if (priceRange === "21-50") return price > 20 && price <= 50;
        if (priceRange === "51-100") return price > 50 && price <= 100;
        if (priceRange === "100+") return price > 100;
        return true;
      });
    }

    setFilteredToys(result);
  }, [searchTerm, selectedCategory, priceRange, toys]);

  // Extract unique categories from toys
  const categories = ["All", ...new Set(toys.map((toy) => toy.subCategory))];

  const SkeletonCard = () => (
    <div className="bg-white rounded-xl shadow-md p-4 animate-pulse">
      <div className="h-40 bg-gray-300 rounded-md mb-3"></div>
      <div className="h-5 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  );

  return (
    <div className="bg-gradient-to-b from-purple-100 to-pink-50 min-h-screen py-10">
      {/* Page Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-purple-600 mb-3">
          All Toys Collection
        </h1>
        <p className="text-gray-700 max-w-xl mx-auto">
          Explore our complete collection of amazing toys! Use filters to find
          exactly what you're looking for.
        </p>
      </div>

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Search Bar */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Search Toys
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none bg-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price Range
              </label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none bg-white"
              >
                <option value="All">All Prices</option>
                <option value="0-20">$0 - $20</option>
                <option value="21-50">$21 - $50</option>
                <option value="51-100">$51 - $100</option>
                <option value="100+">$100+</option>
              </select>
            </div>
          </div>

          {/* Results Count & Reset */}
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
            <p className="text-gray-600 font-medium">
              Showing {filteredToys.length} of {toys.length} toys
            </p>
            {(searchTerm || selectedCategory !== "All" || priceRange !== "All") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setPriceRange("All");
                }}
                className="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg font-semibold hover:bg-purple-200 transition-colors"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Toys Grid */}
      <section className="max-w-7xl mx-auto px-6">
        {loading ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array(12)
              .fill(0)
              .map((_, i) => (
                <SkeletonCard key={i} />
              ))}
          </div>
        ) : filteredToys.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredToys.map((toy) => (
              <ToyCard key={toy.toyId} toy={toy} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No Toys Found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your filters or search term
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setPriceRange("All");
              }}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>

      {/* Bottom Spacing */}
      <div className="h-20"></div>
    </div>
  );
};

export default AllItems;