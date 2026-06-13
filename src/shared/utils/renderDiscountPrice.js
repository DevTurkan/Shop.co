export const calculateDiscountPrice = (price, discountPercentage) => {
    if (!price) return "0.00";

    if (!discountPercentage || discountPercentage <= 0) {
      return Number(price).toFixed(2);
    }

    const discountAmount = (price * discountPercentage) / 100;
    const finalPrice = price - discountAmount;

    return finalPrice.toFixed(2);
  };