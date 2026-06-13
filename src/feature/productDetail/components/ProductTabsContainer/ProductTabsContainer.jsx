import { useMemo } from "react";
import Tabs from "@/shared/components/Tabs";
import { getProductTabsConfig } from "@/shared/utils/productTabs";

const ProductTabsContainer = ({ productData }) => {
  const productTabs = useMemo(() => {
    const config = getProductTabsConfig(productData);

    return config.map((tab) => {
      const Component = tab.component;

      return {
        id: tab.id,
        label: tab.label,
        content: <Component {...tab.props} />,
      };
    });
  }, [productData]);
  return (
    <div>
      <Tabs items={productTabs} defaultActiveId="reviews" />
    </div>
  );
};

export default ProductTabsContainer;
