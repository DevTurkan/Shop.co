import { ArrowRightIcon, TagIcon } from "@/assets/icons";
import Divider from "@/shared/components/Divider";

const OrderSummary = ({ summaryData = [] }) => {
  const subtotal = summaryData.reduce((acc, item) => {
    return acc + Number(item.price) * item.quantity;
  }, 0);

  const discountRate = 0.2;
  const discount = 100 * discountRate;

  const deliveryFee = summaryData.length > 0 ? 15 : 0;

  const total = subtotal - discount + deliveryFee;

  return (
    <div className="border border-[rgba(0,0,0,0.1)] rounded-2xl px-4 py-2 space-y-6 bg-white">
      <h2 className="text-[20px] md:text-[24px] font-bold">Order Summary</h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-[rgba(0,0,0,0.6)] font-normal text-[16px] md:text-[20px]">
            Subtotal
          </span>
          <span className="text-[rgba(0,0,0,1)] font-bold text-[16px] md:text-[20px]">
            ${Math.round(subtotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[rgba(0,0,0,0.6)] font-normal text-[16px] md:text-[20px]">
            Discount (-20%)
          </span>
          <span className="text-[rgba(255,51,51,1)] font-bold text-[16px] md:text-[20px]">
            -${Math.round(discount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[rgba(0,0,0,0.6)] font-normal text-[16px] md:text-[20px]">
            Delivery Fee
          </span>
          <span className="text-[rgba(0,0,0,1)] font-bold text-[16px] md:text-[20px]">
            ${deliveryFee}
          </span>
        </div>

        <Divider />

        <div className="flex justify-between text-lg md:text-xl font-bold">
          <span className="text-[rgba(0,0,0,1)] font-normal text-[16px] md:text-[20px]">
            Total
          </span>
          <span className="text-[rgba(0,0,0,1)] font-bold text-[20px] md:text-[24px]">
            ${Math.round(total)}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-grow">
          <span className="absolute inset-y-0 left-4 flex items-center text-[rgba(0,0,0,0.4)]">
            <TagIcon />
          </span>
          <input
            type="text"
            placeholder="Add promo code"
            className="w-full bg-[rgba(240,240,240,1)] rounded-full pl-12 pr-4 py-3 text-sm focus:outline-none placeholder:text-[rgba(0,0,0,0.4)] placeholder:text-[14px] md:placeholder:text-[16px] placeholder:font-normal"
          />
        </div>
        <button className="bg-[rgba(0,0,0,1)] text-white px-5 py-2 rounded-full font-medium text-[14px] md:text-[16px] cursor-pointer hover:bg-gray-900 transition-colors">
          Apply
        </button>
      </div>

      <button className="w-full bg-black text-white rounded-full py-4 px-4 font-medium text-[14px] md:text-[16px] flex items-center justify-center gap-3 cursor-pointer hover:bg-gray-900 transition-colors">
        <span>Go to Checkout</span>
        <ArrowRightIcon />
      </button>
    </div>
  );
};

export default OrderSummary;
