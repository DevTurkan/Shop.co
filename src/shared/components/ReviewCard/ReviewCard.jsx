import { DotsIcon, VerifiedIcon } from "@/assets/icons";
import { formatDate } from "@/shared/utils/formatDate";
import { renderStars } from "@/shared/utils/renderStars";

const ReviewCard = ({ review }) => {
  return (
    <div
      key={review.id}
      className="border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-4"
    >
      <div>
        <div className="flex justify-between items-center">
          <div className="flex space-x-1">{renderStars(review.rating)}</div>
          <button className="p-1 hover:bg-gray-50 rounded-full transition">
            <DotsIcon />
          </button>
        </div>

        <div className="flex items-center mt-3 space-x-2">
          <span className="font-bold text-[16px] md:text-[20px]">
            {review.reviewerName}
          </span>
          <VerifiedIcon size="16" />
        </div>

        <p className="text-gray-500 text-sm md:text-base leading-relaxed mt-2">
          {review.comment}
        </p>
      </div>

      <div className="text-gray-400 text-sm font-medium pt-2">
        Posted on {formatDate(review?.date)}
      </div>
    </div>
  );
};

export default ReviewCard;
