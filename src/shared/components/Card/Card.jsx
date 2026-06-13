import { renderStars } from "@/shared/utils/renderStars";
import { NavLink } from "react-router-dom";
import { calculateDiscountPrice } from "@/shared/utils/renderDiscountPrice";

function Card(props) {
  const { id, image, title, rate, price, prevPrice, discount } = props;

  return (
    <>
      <NavLink to={`/shop/detail?id=${id}&product=${title}`}>
        <div className="flex flex-col justify-between">
          <div className="h-[298px] rounded-2xl bg-[#F0EEED] overflow-hidden">
            <img className="h-full w-full object-cover" src={image} alt="" />
          </div>
          <div className="mt-4">
            <h2 className="font-bold text-xl truncate">{title}</h2>
            <div className="flex my-2">
              <div className=" flex items-center me-2 text-[#ffc633]">
                {renderStars(rate)}
              </div>
              <p className="text-sm">
                {rate}/<span className="opacity-60">5</span>
              </p>
            </div>
            <div className="gap-3 flex flex-wrap items-center">
              <span className="font-bold text-2xl">
                $
                {calculateDiscountPrice(
                  price,
                  discount,
                )}
              </span>
              <span className="font-bold text-2xl opacity-40 line-through">
                ${price}
              </span>


              {discount && (
                <span className="bg-[#ff33331a] text-[#ff3333] rounded-[62px] py-1.5 px-3.5 flex items-center justify-center font-medium text-xs">
                  {discount}%
                </span>
              )}
            </div>
          </div>
        </div>
      </NavLink>
    </>
  );
}
export default Card;
