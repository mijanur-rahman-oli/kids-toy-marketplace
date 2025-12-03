import React from "react";
import { Link } from "react-router";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white">

      {/* Our Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=400&fit=crop" 
                  alt="ToyTopia Store" 
                  className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white px-6 py-4 rounded-xl shadow-lg">
                  <div className="text-3xl font-bold">2025</div>
                  <div className="text-sm">Established</div>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
               <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Building Dreams Since 2025
              </h2>
              <p className="text-md text-gray-600 mb-6 leading-relaxed">
                ToyTopia was founded by <strong>Mijanur Rahman</strong> with a clear vision: 
                to create a trusted platform where parents can find high-quality, safe, and 
                educational toys that inspire children's growth and development.
              </p>
              <p className="text-md text-gray-600 mb-6 leading-relaxed">
                What began as a passion project has evolved into a comprehensive online toy 
                store serving thousands of families worldwide. We carefully select each product 
                in our catalog, ensuring it meets stringent safety standards and delivers 
                genuine educational value.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-lg">🛡️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Safety First</h3>
                    <p className="text-gray-600">All products rigorously tested and certified</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-lg">🎓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Educational Focus</h3>
                    <p className="text-gray-600">STEM toys that promote learning through play</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-lg">💚</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Eco-Conscious</h3>
                    <p className="text-gray-600">Sustainable materials and responsible packaging</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Why Choose ToyTopia?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We go beyond being just another toy store. Here's what sets us apart.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">✓</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Certified Safety Standards</h3>
              <p className="text-gray-600">All toys meet international safety regulations including ASTM and EN71 standards.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">🚚</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fast & Reliable Shipping</h3>
              <p className="text-gray-600">Free shipping on orders over $50 with tracking provided for all shipments.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Easy Returns</h3>
              <p className="text-gray-600">Not satisfied? Hassle-free 30-day return policy on all products.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">💳</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Payments</h3>
              <p className="text-gray-600">Shop with confidence using encrypted payment processing and multiple payment options.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">🎁</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Gift Wrapping Available</h3>
              <p className="text-gray-600">Make every occasion special with our complimentary gift wrapping service.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">📞</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600">Our knowledgeable team provides personalized recommendations and assistance.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;