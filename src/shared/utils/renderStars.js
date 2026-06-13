import React from "react";
import { StarIcon, HalfStarIcon } from "@/assets/icons";
import { IoStarOutline } from "react-icons/io5";

export const renderStars = (rating = 0) => {
  return Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1;

    if (rating >= starValue) {
      return React.createElement(StarIcon, { key: index });
    }

    if (rating > index && rating < starValue) {
      return React.createElement(HalfStarIcon, { key: index });
    }

    return React.createElement(IoStarOutline, {
      key: index,
      className: "text-[rgba(255,198,51,1)] text-2xl",
    });
  });
};
