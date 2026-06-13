import  ProductSection  from "@/shared/components/ProductSection";
import { useFetchData } from "@/shared/hooks/useFetchData";
import { getProducts } from "@/shared/services/api/product.api";

 const TopSelling = () => {
  const { data } = useFetchData(() => getProducts({ limit: 4 })); 
  return <ProductSection title="TOP SELLING" products={data?.products || []} linkPath="/shop" />;
};
export default TopSelling;