import { Link, NavLink } from "react-router";
import logo from "../assets/logo.png"
import MyContainer from "./MyContainer";
import MyLink from "./MyLink";
import { use } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { HashLoader } from "react-spinners";


const Navbar = () => {

  const { user, signoutUserFunc, setUser, loading, setLoading } =
    use(AuthContext);


  const handleSignout = () => {
    signoutUserFunc()
      .then(() => {
        toast.success("Signout successful");
        setUser(null);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  // console.log(loading);

  return (
    <div className="bg-slate-100 sticky top-0 z-50 border-b p-1 pr-14 md:pr-24 border-b-slate-300">
      <MyContainer className="flex items-center justify-between">

         <figure className="hidden md:flex w-50 h-20 items-center justify-center">
          <img src={logo} className="" />
        </figure>

        <ul className="flex ml-8 items-center gap-6">
          <li>
            <MyLink to={"/"}>Home</MyLink>
          </li>
          <li>
            <MyLink to={"/all-items"}>All Items</MyLink>
          </li>
          <li>
            <MyLink to={"/about-us"}>About</MyLink>
          </li>
              <li>
            <MyLink to={"/contact"}>Contact</MyLink>
          </li>

          {user && (
            <li>
              <MyLink to={"/profile"}>Profile</MyLink>
            </li>
          )}
        </ul>

        {loading ? (
          <HashLoader color="#e74c3c" size={30} />
        ) : user ? (
          <div className="text-center space-y-3">
            <div className="flex justify-center items-center gap-2">

              <div className="relative flex items-center gap-2 group">

                <img
                  src={user?.photoURL || "https://via.placeholder.com/88"}
                  alt={user?.displayName || "User"}
                  className="h-[40px] w-[40px] rounded-full cursor-pointer"
                />

                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2
                  bg-gray-800 text-white text-xs px-2 py-1 rounded
                  opacity-0 group-hover:opacity-100 transition-opacity duration-200
                  pointer-events-none whitespace-nowrap">
                  {user?.displayName || user?.email || "User"}
                </div>
              </div>

              <button
                onClick={handleSignout}
                className="bg-red-500 text-white px-3 py-1 rounded-md font-semibold hover:bg-red-600 transition"
              >
                Log Out
              </button>
            </div>
          </div>
        ) : (
          <button className="bg-purple-500 text-white px-4 py-2 rounded-md font-semibold cursor-pointer">
            <Link to={"/signin"}>Sign in</Link>
          </button>
        )}

      </MyContainer>
    </div>
  );
};

export default Navbar;
