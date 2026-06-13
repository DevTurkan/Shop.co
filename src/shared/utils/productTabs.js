import ProductDetails from "@/feature/productDetail/components/ProductDetails";
import RatingReview from "@/feature/productDetail/components/RatingReviews";
import Faqs from "@/feature/productDetail/components/Faqs";

export const getProductTabsConfig = (productData) => [
  {
    id: "details",
    label: "Product Details",
    component: ProductDetails,
    props: { productData },
  },
  {
    id: "reviews",
    label: "Rating & Reviews",
    component: RatingReview,
    props: { productData},
  },
  {
    id: "faqs",
    label: "FAQs",
    component: Faqs,
    props: { productData },
  },
];
