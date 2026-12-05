import { ComponentType } from "react";
import { Route, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
import StoreLayout from "@/components/layout/StoreLayout";
import ProtectedRoute from "@/components/routing/ProtectedRoute";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import HomePage from "@/pages/store/Home";
import ShopPage from "@/pages/store/Shop";
import ProductPage from "@/pages/store/Product";
import CartPage from "@/pages/store/Cart";
import CheckoutPage from "@/pages/store/Checkout";
import OrderComplete from "@/pages/store/OrderComplete";
import AboutPage from "@/pages/store/About";
import LoginPage from "@/pages/auth/Login";
import RegisterPage from "@/pages/auth/Register";
import NotFound from "@/pages/NotFound";
import ErrorPage from "@/pages/ErrorPage";

// dashboard screens load on demand
const lazy = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default });

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<ErrorPage />}>
      <Route element={<StoreLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ShopPage />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route
          path="checkout"
          element={
            <ProtectedRoute allow="user">
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route path="checkout/complete" element={<OrderComplete />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route
        path="login"
        element={
          <ProtectedRoute allow="guest">
            <LoginPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="register"
        element={
          <ProtectedRoute allow="guest">
            <RegisterPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="dashboard"
        element={
          <ProtectedRoute allow="admin">
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index lazy={lazy(() => import("@/pages/dashboard/Overview"))} />
        <Route path="products" lazy={lazy(() => import("@/pages/dashboard/Products"))} />
        <Route path="categories" lazy={lazy(() => import("@/pages/dashboard/Categories"))} />
        <Route path="customers" lazy={lazy(() => import("@/pages/dashboard/Customers"))} />
      </Route>
    </Route>
  )
);

export default router;
