import { TrashIcon } from "@/assets/icons";

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  const colorId = item.selectedColor?.id;
  const sizeId = item.selectedSize?.id;

  return (
    <div className="flex">
      <div className="w-[99px] h-[99px] md:w-[124px] md:h-[124px] bg-[#F0EEED] rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="object-cover mix-blend-multiply w-full h-full"
        />
      </div>

      <div className="flex flex-col justify-between grow ml-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-[16px] md:text-[20px] text-black">
              {item.title}
            </h3>
            <p className="text-[12px] md:text-[14px] mt-1 text-black">
              Size:{" "}
              <span className="text-gray-400"> {item.selectedSize?.name}</span>
            </p>
            <p className="text-[12px] md:text-[14px] text-black">
              Color:{" "}
              <span className="text-gray-400"> {item.selectedColor?.name}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id, colorId, sizeId)}
            className="text-[#FF3333] hover:opacity-75 transition-opacity cursor-pointer p-1"
            title="Səbətdən sil"
          >
            <TrashIcon />
          </button>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-bold text-[20px] md:text-[24px]">
            ${item.price}
          </span>

          <div className="flex items-center justify-between bg-[#F0F0F0] rounded-full px-5 py-3 gap-5 select-none">
            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(item.id, colorId, sizeId, item.quantity - 1)
              }
              className="flex items-center justify-center text-xl font-medium w-5 h-5 text-black cursor-pointer hover:opacity-60 transition-opacity"
            >
              —
            </button>

            <span className="text-sm md:text-base font-medium text-black min-w-[16px] text-center">
              {item.quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(item.id, colorId, sizeId, item.quantity + 1)
              }
              className="flex items-center justify-center text-xl font-medium w-5 h-5 text-black cursor-pointer hover:opacity-60 transition-opacity"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
