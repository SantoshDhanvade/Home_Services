import { createBrowserRouter, RouterProvider, Outlet, Navigate, useLocation } from "react-router-dom";
import { useAdminAuth } from "./Admin/AdminAuthContex.jsx";
import Home from "./pages/Home.jsx"; 
import Feedback from "./pages/Feedback.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import Nav from "./components/common/Nav.jsx";
import Review from "./components/customer/Review.jsx";
import BookProvider from "./pages/BookProvider.jsx";
import AllProviders from "./pages/AllProviders.jsx";
import Detailc from "./components/customer/Detail.jsx"; 
import Detailp from "./components/provider/Detail.jsx"; 
import GenrateRecept from "./components/provider/GenrateRecept.jsx";
import ProviderDashBord from "./components/provider/ProviderDashBord.jsx"; 
import AdminLogin from "./Admin/AdminLogin.jsx";
import AdminNav from "./Admin/Nav.jsx";
import CustomerAccounts from "./Admin/CustomerAccounts.jsx";
import ProviderAccounts from "./Admin/ProviderAccounts.jsx";
import Feedbacks from "./Admin/Feedbacks.jsx";
import "./App.css";

const CustomerLayout = () => {
  const location = useLocation();
  return (
    <div id="cus">
      <div id="cus-nav">
        <Nav />
      </div>
      <main id="cus-main">
        <Outlet key={location.pathname} />
      </main>
    </div>
  );
};

const AdminLayout = () => (
  <div id="adm">
    <div id="adm-nav">
      <AdminNav />
    </div>
    <main id="adm-main">
      <Outlet />
    </main>
  </div>
);

const ProviderLayout = () => (
  <div id="prov">
    <div id="prov-nav">
      <Nav /> 
    </div>
    <main id="prov-main">
      <Outlet key={location.pathname}/>
    </main> 
  </div>
);

const ProtectedAdminRoute = () => {
  const { isAdminLoggedIn } = useAdminAuth();
  return isAdminLoggedIn ? <AdminLayout /> : <Navigate to="/adminLogin" />;
};

const router = createBrowserRouter([
  
  {
    path: "/",
    element: <Navigate to="/HomeServiceProvider/customer" /> 
  },
  {
    path: "/HomeServiceProvider/customer",
    element: <CustomerLayout />, 
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> }, 
      { path: "feedback", element: <Feedback /> },
      { path: "about", element: <About /> },
      { path: "review", element: <Review /> },
      { path: "detailc-provider", element: <Detailc /> }, 
      { path: "bookProvider/:id", element: <BookProvider /> }, 
      { path: "allproviders", element: <AllProviders /> },
    ],
  },

  {
    path: "/HomeServiceProvider/provider",
    element: <ProviderLayout />, 
    children: [
        { index: true, element: <ProviderDashBord /> },
        { path: "feedback", element: <Feedback /> },
        { path: "detail-customer", element: <Detailp /> },
        { path: "generate-receipt", element: <GenrateRecept /> },
    ]
  },

  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  
  { path: "/adminLogin", element: <AdminLogin /> },
  {
    path: "/admin",
    element: <ProtectedAdminRoute />,
    children: [
      { index: true, element: <Navigate to="customerAccounts" /> },
      { path: "customerAccounts", element: <CustomerAccounts /> },
      { path: "providerAccounts", element: <ProviderAccounts /> },
      { path: "feedbacks", element: <Feedbacks /> },
    ],
  },
  
  { path: "*", element: <ErrorPage /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}