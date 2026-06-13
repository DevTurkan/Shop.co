import ProductSection  from "@/shared/components/ProductSection";
import { useFetchData } from "@/shared/hooks/useFetchData";
import { getProducts } from "@/shared/services/api/product.api";

 const NewArrivals = () => {
  const { data } = useFetchData(() => getProducts({ limit: 4 }));
  return <ProductSection title="NEW ARRIVALS" products={data?.products || []} linkPath="/shop" className="border-b" />;
};
export default NewArrivals;