import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Spinner from "@/shared/components/Spinner";
import Layout from "@/shared/components/Layout";
import NotFound from "@/shared/components/NotFound";

const Home = lazy(() => import("@/feature/home/pages/home"));
const Shop = lazy(() => import("@/feature/shop/pages/shop"));
const Cart = lazy(() => import("@/feature/cart/pages/Cart"));
const Reviews = lazy(
  () => import("@/feature/productDetail/pages/ProductDetail"),
);

export const ProtectedRouter = () => {
  return (
    <Layout>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/detail" element={<Reviews />} />
          <Route path="/cart" element={<Cart />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};
