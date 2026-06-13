import { useEffect, useState } from "react";
import { CheckIcon } from "@/assets/icons";
import Title from "@/shared/components/Title";
import Divider from "@/shared/components/Divider";
import QuantitySelector from "@/shared/components/QuantitySelector/QuantitySelector";
import {
  DEFAULT_COLORS,
  DEFAULT_SIZES,
} from "@/feature/productDetail/constants/overview";
import { renderStars } from "@/shared/utils/renderStars";
import { calculateDiscountPrice } from "@/shared/utils/renderDiscountPrice";
import { useCart } from "@/shared/providers/cartContext/useCart";
import { Toaster, toast } from "react-hot-toast";

const ProductDetail = ({ productData }) => {
  const { addToCart } = useCart();
  const maxStock = productData?.stock || 1;
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLORS[0]);
  const [selectedSize, setSelectedSize] = useState(DEFAULT_SIZES[1]);

  const handleIncrement = () => {
    setQuantity((prev) => (prev < maxStock ? prev + 1 : prev));
  };

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleAddToCart = () => {
    if (!productData) return;

    addToCart(productData, quantity, selectedColor, selectedSize);

    toast.success(`${productData.title} added to cart!`);
  };

  useEffect(() => {
    setQuantity(1);
    setSelectedColor(DEFAULT_COLORS[0]);
    setSelectedSize(DEFAULT_SIZES[1]);
  }, [productData]);

  return (
    <section>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-6 flex flex-col lg:flex-row gap-3.5 w-full">
          <div className="w-full aspect-[444/444] lg:aspect-[444/530] bg-[#F0EEED] rounded-[20px] overflow-hidden flex items-center justify-center order-1 lg:order-2">
            <img
              src={productData.thumbnail}
              alt={productData.title}
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>

          <div className="flex flex-row lg:flex-col gap-3.5 w-full lg:w-[152px] flex-shrink-0 order-2 lg:order-1">
            <div className="flex-1 lg:w-full aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden cursor-pointer flex items-center justify-center border border-black/10 hover:border-black transition-all">
              <img
                src={productData.thumbnail}
                alt={productData.title}
                className="w-full h-full object-cover mix-blend-multiply"
              />
            </div>
            <div className="flex-1 lg:w-full aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden cursor-pointer flex items-center justify-center border border-transparent hover:border-black transition-all">
              <img
                src={productData.thumbnail}
                alt={productData.title}
                className="w-full h-full object-cover mix-blend-multiply"
              />
            </div>
            <div className="flex-1 lg:w-full aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden cursor-pointer flex items-center justify-center border border-transparent hover:border-black transition-all">
              <img
                src={productData.thumbnail}
                alt={productData.title}
                className="w-full h-full object-cover mix-blend-multiply"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 w-full flex flex-col pt-1 lg:pt-0">
          <div className="font-black text-[24px] md:text-[40px] uppercase">
            <Title title={productData.title} />
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center text-xl gap-0.5 text-[#FFC633]">
              {renderStars(productData.rating)}
            </div>
            <span className="font-normal text-[14px] md:text-[16px] ml-1 text-black">
              {productData.rating}
              <span className="text-black/60">/5</span>
            </span>
          </div>

          <div className="flex items-center gap-3 mt-3">
            <span className="font-bold text-[24px] md:text-[32px] text-black">
              $
              {calculateDiscountPrice(
                productData.price,
                productData.discountPercentage,
              )}
            </span>
            <span className="font-bold text-[24px] md:text-[32px] text-black/30 line-through">
              ${productData.price}
            </span>
            <span className="bg-[#FF3333]/10 text-[#FF3333] text-[12px] md:text-[14px] font-medium px-3 py-1 rounded-full">
              -{productData.discountPercentage}%
            </span>
          </div>

          <p className="text-black/60 text-[14px] md:text-[16px] mt-5 leading-relaxed font-normal">
            {productData.description}
          </p>

          <Divider />

          <div>
            <span className="text-black/60 text-[14px] md:text-[16px] font-normal">
              Select Colors
            </span>
            <div className="flex items-center gap-4 mt-3">
              {DEFAULT_COLORS.map((color) => {
                const isSelected = selectedColor.id === color.id;

                return (
                  <button
                    key={color.id}
                    type="button"
                    title={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-[37px] h-[37px] rounded-full ${color.class} flex items-center justify-center cursor-pointer transition-all active:scale-90 relative shadow-sm hover:scale-105`}
                  >
                    {isSelected && (
                      <span className="text-white text-sm font-bold animate-fadeIn">
                        <CheckIcon />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <Divider />

          <div>
            <span className="text-black/60 text-[14px] md:text-[16px] font-normal">
              Choose Size
            </span>
            <div className="flex flex-wrap gap-3 mt-3">
              {DEFAULT_SIZES.map((size) => {
                const isSelected = selectedSize.id === size.id;

                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`
                      px-5 py-2.5 md:px-6 md:py-3 rounded-full text-[14px] md:text-sm font-normal cursor-pointer transition-all active:scale-95
                      ${
                        isSelected
                          ? "bg-black text-white font-medium"
                          : "bg-[#F0F0F0] text-black/60 hover:bg-[#EAEAEA]"
                      }
                    `}
                  >
                    {size.name}
                  </button>
                );
              })}
            </div>
          </div>

          <Divider />

          <div className="flex items-center gap-3 md:gap-5 mt-1 w-full">
            <QuantitySelector
              quantity={quantity}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              maxStock={maxStock}
            />

            <button
              onClick={handleAddToCart}
              className="flex-grow bg-black text-white rounded-full py-4 px-8 font-medium text-sm md:text-base hover:bg-gray-900 transition-all cursor-pointer active:scale-[0.98] text-center"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
