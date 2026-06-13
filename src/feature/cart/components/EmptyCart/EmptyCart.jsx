import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 antialiased flex flex-col items-center justify-center select-none">
      <div className="flex flex-col items-center text-center max-w-[400px]">
        <div className="text-[#D0D5DD] mb-4">
          <svg
            width="72"
            height="72"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </div>

        <h2 className="text-[24px] md:text-[32px] font-medium text-[rgba(0,0,0,0.3)] mb-6">
          Your shopping cart is empty.
        </h2>

        <Link
          to="/shop"
          className="bg-[#0F1322] text-white px-14 py-4 rounded-full font-medium text-lg hover:bg-black transition-all active:scale-[0.98]"
        >
          Shop
        </Link>
      </div>
    </section>
  );
};

export default EmptyCart;
