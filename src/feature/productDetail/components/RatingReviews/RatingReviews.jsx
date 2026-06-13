import { useState } from "react";
import ReviewCard from "@/shared/components/ReviewCard";
import { FilterIcon, ArrowDownIcon } from "@/assets/icons";
import Dropdown from "@/shared/components/Dropdown";

const RatingReview = ({ productData }) => {
  const sortOptions = [
    { label: "Latest", value: "latest" },
    { label: "Top Rated", value: "top-related" },
  ];
  const [showAll, setShowAll] = useState(false);

  const reviews = productData.reviews || [];

  const displayedReviews = showAll ? reviews : reviews.slice(0, 4);

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-baseline space-x-2">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">
            All Reviews
          </h2>
          <span className="text-sm text-gray-400 font-normal">
            ({reviews.length})
          </span>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button className="p-3 bg-[#F0F0F0] rounded-full hover:bg-gray-200 transition">
            <FilterIcon />
          </button>
          <div className="mx-4">
            <Dropdown selectItems={sortOptions} text={"Sort by:"} />
          </div>

          <button className="bg-black text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition">
            Write a Review
          </button>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-5 transition-all duration-300 ${
          showAll ? "max-h-[620px] overflow-y-auto pr-2 custom-scrollbar" : ""
        }`}
      >
        {displayedReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {reviews.length <= 4 && !showAll && (
        <div className="flex justify-center mt-9">
          <button
            onClick={() => setShowAll(true)}
            className="border border-gray-200 px-10 py-3 rounded-full text-sm font-medium text-black hover:bg-gray-50 transition cursor-pointer"
          >
            Load More Reviews
          </button>
        </div>
      )}

      {showAll && (
        <div className="flex justify-center mt-9">
          <button
            onClick={() => setShowAll(false)}
            className="border border-gray-200 px-10 py-3 rounded-full text-sm font-medium text-black hover:bg-gray-50 transition cursor-pointer"
          >
            Show Less
          </button>
        </div>
      )}
    </>
  );
};

export default RatingReview;
