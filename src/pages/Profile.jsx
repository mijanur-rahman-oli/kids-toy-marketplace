import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext"; 

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({
    displayName: "",
    email: "",
    phone: "",
    address: "",
    birthday: "",
    favoriteColor: "Blue",
    wishlistCount: 0,
    totalOrders: 0,
    photoURL: "",
    authProvider: ""
  });
  
  const { user, signoutUserFunc } = useContext(AuthContext);
  const navigate = useNavigate();


  useEffect(() => {
    if (user) {
      setUserData({
        displayName: user.displayName || user.email?.split('@')[0] || "Kiddo", 
        email: user.email || "",
        phone: "",
        address: "",
        birthday: "",
        favoriteColor: "Blue",
        wishlistCount: 0,
        totalOrders: 0,
        photoURL: user.photoURL || "",
        authProvider: user.providerData?.[0]?.providerId === "google.com" 
          ? "Google" 
          : "Email"
      });
      setLoading(false);
    } else {
      navigate("/login");
    }
  }, [user, navigate]);



  const handleLogout = async () => {
    try {
      const result = await signoutUserFunc(); 
      if (result.success) {
        toast.success("👋 See you soon! Logged out successfully!");
        navigate("/");
      }
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
    
      const { updateProfileFunc } = useContext(AuthContext);
      const result = await updateProfileFunc(userData.displayName, userData.photoURL);
      
      if (result.success) {
        toast.success("🎉 Profile updated successfully!");
        setIsEditing(false);
      }
      setLoading(false);
    } catch (error) {
      toast.error("Failed to update profile. Please try again.");
      setLoading(false);
    }
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-purple-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <span className="mr-3">👤</span>
            My Profile
          </h1>
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {userData.authProvider}
            </span>
            <Link 
              to="/" 
              className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              🛒 Shop Toys
            </Link>
          </div>
        </div>

        
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
   
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-8 text-white text-center relative">
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Member Since 2024
              </span>
            </div>
            
            <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white">
              {userData.photoURL ? (
                <img 
                  src={userData.photoURL} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              {!userData.photoURL && <span className="text-4xl">🧸</span>}
            </div>
            
            <h2 className="text-2xl font-bold mb-1">{userData.displayName}</h2>
            <p className="text-purple-100">{userData.email}</p>
          </div>

  
          <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{userData.wishlistCount}</div>
              <div className="text-sm text-gray-600">Wishlist</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-600">{userData.totalOrders}</div>
              <div className="text-sm text-gray-600">Orders</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">⭐ 4.9</div>
              <div className="text-sm text-gray-600">Rating</div>
            </div>
          </div>


          <div className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  📧 Account Info
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={userData.displayName}
                      onChange={(e) => setUserData({...userData, displayName: e.target.value})}
                      disabled={!isEditing}
                      className={`w-full px-3 py-2 border rounded-lg ${
                        isEditing 
                          ? 'border-purple-300 focus:ring-purple-500 focus:border-purple-500' 
                          : 'bg-gray-100'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={userData.email}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 bg-gray-100 rounded-lg"
                    />
                  </div>
                </div>
              </div>


              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  🚚 Delivery Address
                </h3>
                <textarea
                  value={userData.address}
                  onChange={(e) => setUserData({...userData, address: e.target.value})}
                  disabled={!isEditing}
                  rows={3}
                  placeholder="Enter your delivery address"
                  className={`w-full px-3 py-2 border rounded-lg resize-none ${
                    isEditing 
                      ? 'border-purple-300 focus:ring-purple-500 focus:border-purple-500' 
                      : 'bg-gray-100'
                  }`}
                />
              </div>
            </div>


            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                🎈 Kid's Info
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                  <input
                    type="date"
                    value={userData.birthday}
                    onChange={(e) => setUserData({...userData, birthday: e.target.value})}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border rounded-lg ${
                      isEditing 
                        ? 'border-purple-300 focus:ring-purple-500 focus:border-purple-500' 
                        : 'bg-gray-100'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Favorite Color</label>
                  <select
                    value={userData.favoriteColor}
                    onChange={(e) => setUserData({...userData, favoriteColor: e.target.value})}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border rounded-lg ${
                      isEditing 
                        ? 'border-purple-300 focus:ring-purple-500 focus:border-purple-500' 
                        : 'bg-gray-100'
                    }`}
                  >
                    <option value="Blue">Blue 🚀</option>
                    <option value="Pink">Pink 💖</option>
                    <option value="Yellow">Yellow ☀️</option>
                    <option value="Green">Green 🌳</option>
                    <option value="Purple">Purple ✨</option>
                  </select>
                </div>
              </div>
            </div>
          </div>


          <div className="px-6 py-4 bg-gray-50 border-t flex justify-end space-x-3">
            {!isEditing ? (
              <>
                <button
                  onClick={handleEditToggle}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                >
                  ✏️ Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                >
                  🚪 Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEditToggle}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center disabled:opacity-50"
                >
                  {loading ? "💾 Saving..." : "💾 Save Changes"}
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;