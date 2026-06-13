import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTitle } from "@/shared/hooks/useTitle";
import Card from "@/shared/components/Card";
import Filters from "@/feature/shop/components/Filters";
import Dropdown from "@/shared/components/Dropdown";
import { HiAdjustments } from "react-icons/hi";

import {
  getProducts,
  getProductsByCategory,
} from "@/shared/services/api/product.api";
import Pagination from "../../components/Pagination";
import Button from "@/shared/components/Button";

const Shop = () => {
  useTitle("Category | SHOP.CO");

  const sortOptions = [
  { label: "Most Popular", value: "popular" },
  { label: "Low Price", value: "low-price" },
  { label: "High Price", value: "high-price" }
];

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const itemsPerPage = 9;

  const currentPage = Number(searchParams.get("page")) || 1;
  const currentCategory = searchParams.get("category") || "";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || 99999;

  const getProductList = async () => {
    const apiParams = {
      limit: 0,
    };

    try {
      let productList;

      if (currentCategory) {
        productList = await getProductsByCategory(currentCategory, apiParams);
      } else {
        productList = await getProducts(apiParams);
      }

      const allFiltered = productList.data.products.filter(
        (prd) => prd.price >= minPrice && prd.price <= maxPrice,
      );

      const sortBy = searchParams.get("sortBy") || "popular";
      if (sortBy === "low-price") {
        allFiltered.sort((a, b) => a.price - b.price);
      }
      if (sortBy === "high-price") {
        allFiltered.sort((a, b) => b.price - a.price);
      }
      if (sortBy === "popular") {
        allFiltered.sort((a, b) => b.rating - a.rating);
      }

      setTotalProducts(allFiltered.length);
      const skip = (currentPage - 1) * itemsPerPage;
      const currentPageProducts = allFiltered.slice(skip, skip + itemsPerPage);
      setProducts(currentPageProducts);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getProductList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [searchParams]);

  const handlePageChange = (pageNumber) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", pageNumber);
    setSearchParams(newParams);
  };

  const currentStartItem = (currentPage - 1) * itemsPerPage + 1;
  const currentEndItem = Math.min(currentPage * itemsPerPage, totalProducts);


  useEffect(() => {
    if (isFilterOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isFilterOpen]);

  return (
    <>
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-12 gap-6 p-4 relative">
          <aside className="hidden lg:block lg:col-span-3">
            <Filters status={true} />
          </aside>
          <div className="block lg:hidden ">
            <Filters
              isOpen={isFilterOpen}
              close={() => setIsFilterOpen(false)}
            />
          </div>

          {isFilterOpen && (
            <div
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />
          )}

          <div className="col-span-12 lg:hidden ">
            <Button
              title={
                <div className="flex items-center gap-2">
                  Filters <HiAdjustments className="w-5 h-5" />
                </div>
              }
              handleButtonClick={() => setIsFilterOpen(true)}
            />
          </div>

          <div className="col-span-12 md:col-span-12 lg:col-span-9">
            <div className="flex md:flex-row flex-col justify-between md:items-center items-start mb-6">
              <h2 className="text-3xl font-bold">Casual</h2>
              <div className="flex sm:flex-row flex-col items-start sm:items-center mt-4 md:mt-0">
                {totalProducts > 0 && (
                  <span className="text-gray-500 text-base me-4">
                    Showing {currentStartItem}-{currentEndItem} of{" "}
                    {totalProducts} Products
                  </span>
                )}

                <div>
                  <Dropdown selectItems={sortOptions} text={"Sort by:"}/>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 sm:gap-10">
              {products.map((prd) => {
                return (
                  <>
                    <Card
                      key={prd.id}
                      id={prd.id}
                      image={prd.images[0]}
                      title={prd.title}
                      rate={prd.rating}
                      price={prd.price}
                      prevPrice={prd?.prevPrice}
                      discount={prd?.discountPercentage}
                    />
                  </>
                );
              })}
            </div>

            <Pagination
              totalProducts={totalProducts}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;
