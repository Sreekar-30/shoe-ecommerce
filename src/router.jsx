import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

import LoadingSpinner from "./components/LoadingSpinner.jsx";
import AppLayout from "./layouts/AppLayout.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const ProductsPage = lazy(() => import("./pages/ProductsPage.jsx"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage.jsx"));
const CartPage = lazy(() => import("./pages/CartPage.jsx"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));
const RegisterPage = lazy(() => import("./pages/RegisterPage.jsx"));
const OrderSuccessPage = lazy(() => import("./pages/OrderSuccessPage.jsx"));

const withSuspense = (Component) => (
  <Suspense fallback={<LoadingSpinner />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: withSuspense(HomePage) },
      { path: "products", element: withSuspense(ProductsPage) },
      { path: "products/:slug", element: withSuspense(ProductDetailsPage) },
      { path: "cart", element: withSuspense(CartPage) },
      { path: "checkout", element: withSuspense(CheckoutPage) },
      { path: "login", element: withSuspense(LoginPage) },
      { path: "register", element: withSuspense(RegisterPage) },
      { path: "order-success", element: withSuspense(OrderSuccessPage) },
    ],
  },
]);

export default router;
