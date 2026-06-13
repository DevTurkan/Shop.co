
const QuantitySelector = ({
  quantity,
  onIncrement,
  onDecrement,
  maxStock = 99, 
}) => {
  return (
    <div className="flex items-center justify-between bg-[#F0F0F0] rounded-full px-5 py-4 gap-6 min-w-[130px] md:min-w-[170px] select-none">
      <button
        type="button"
        onClick={onDecrement}
        disabled={quantity <= 1}
        className={`text-xl font-medium text-black transition-all cursor-pointer 
          ${quantity <= 1 ? "opacity-30 cursor-not-allowed" : "hover:text-gray-500 active:scale-90"}`}
        aria-label="Decrease quantity"
      >
        —
      </button>

      <span className="text-base font-bold text-black min-w-[24px] text-center tabular-nums">
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        disabled={quantity >= maxStock}
        className={`text-xl font-medium text-black transition-all cursor-pointer 
          ${quantity >= maxStock ? "opacity-30 cursor-not-allowed" : "hover:text-gray-500 active:scale-90"}`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
