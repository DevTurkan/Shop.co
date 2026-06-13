import Client from '@/shared/helpers/client';
import { ENDPOINTS } from '../endpoint';
import { successHandler, errorHandler } from '../handler';


export const searchProducts = async (query) => {
  try {
    const response = await Client({
      method: 'get',
      url: ENDPOINTS.PRODUCT.SEARCH,
      params: { q: query },
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};

export const getCategories = async () => {
  try {
    const response = await Client({
      method: 'get',
      url: ENDPOINTS.PRODUCT.CATEGORIES,
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};

export const getProductsByCategory = async (categorySlug, params) => {
  try {
    const response = await Client({
      method: 'get',
      url: ENDPOINTS.PRODUCT.CATEGORY_PRODUCTS(categorySlug),
      params,
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};



export const getProducts = async (params) => {
  try {
    const response = await Client({
      method: 'get',
      url: ENDPOINTS.PRODUCT.INDEX,
      params,
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};

export const getProductById = async (id) => {
  try {
    const response = await Client({
      method: 'get',
      url: ENDPOINTS.PRODUCT.DETAIL(id),
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};

export const createProduct = async (data) => {
  try {
    const response = await Client({
      method: 'post',
      url: ENDPOINTS.PRODUCT.INDEX,
      data,
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};

export const updateProduct  = async (id, data) => {
  try {
    const response = await Client({
      method: 'put',
      url: ENDPOINTS.PRODUCT.DETAIL(id),
      data,
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await Client({
      method: 'delete',
      url: ENDPOINTS.PRODUCT.DETAIL(id),
    });
    return successHandler(response);
  } catch (error) {
    return errorHandler(error);
  }
};
