export const ENDPOINTS = {
  PRODUCT: {
    INDEX: "products",
    DETAIL: (id) => `products/${id}`,
    SEARCH: "products/search",
    CATEGORIES: "products/categories", 
    CATEGORY_PRODUCTS: (categorySlug) => `products/category/${categorySlug}`,
  },


};
