import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import AboutUs from "../pages/AboutUs";
import Profile from "../pages/Profile";
import Signup from "../pages/Signup";
import Signin from "../pages/Signin";
import PrivateRoute from "../privateRoute/PrivateRoute";
import ToyDetails from "../pages/ToyDetails";
import ErrorPage from "../pages/ErrorPage";
import Homepage from "../pages/HomePage";
import ForgotPassword from "../pages/ForgotPassword";
import AllItems from "../pages/AllItems";
import Contact from "../pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/all-items",
        element: <AllItems/>
      },
       {
        path: "/contact",
        element: <Contact/>
      },

      {
        path: "/toydetails/:toyId",
        element: <ToyDetails/>
      },

      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/signin",
        element: <Signin />,
      },
      {
        path: "/forgotPassword",
        element: <ForgotPassword/>
      }
    ],
  },
]);