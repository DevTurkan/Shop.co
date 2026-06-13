import { useSearchParams } from "react-router-dom";
import ProductOverview from "@/feature/productDetail/components/ProductOverview";
import { useFetchData } from "@/shared/hooks/useFetchData";
import { getProductById } from "@/shared/services/api/product.api";
import Spinner from "@/shared/components/Spinner";
import NotFound from "@/shared/components/NotFound";
import ProductTabsContainer from "../../components/ProductTabsContainer";
import ProductSuggestions from "../../components/ProductSuggestions";

function Reviews() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("id");

  const {
    data: productData,
    error,
    loading,
  } = useFetchData(() => getProductById(productId), [productId]);

  if (loading) {
    return <Spinner />;
  }

  if (error || !productId) {
    return <NotFound />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12 md:gap-16">
      {" "}
      <ProductOverview productData={productData} />
      <ProductTabsContainer productData={productData} />
      <ProductSuggestions productData={productData} />
    </div>
  );
}

export default Reviews;
