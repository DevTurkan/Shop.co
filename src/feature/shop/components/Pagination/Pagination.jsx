import React, { useState, useEffect } from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";

 const Pagination = ({totalProducts, itemsPerPage, currentPage, onPageChange}) => {
  const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 500);
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  if (totalPages <= 1) {
    return null;
  }

  const handlePageClick = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      if (onPageChange) {
        onPageChange(pageNumber);
      }
    }
  };

  const getPaginationRange = () => {
    const createRange = (start, end) => {
      let result = [];
      for (let i = start; i <= end; i++) {
        result.push(i);
      }
      return result;
    };

    if (isMobile) {
      if (totalPages <= 5) {
        return createRange(1, totalPages);
      }
      if (currentPage <= 3) {
        return [...createRange(1, 3), "...", totalPages];
      }
      if (currentPage >= totalPages - 2) {
        return [1, "...", ...createRange(totalPages - 2, totalPages)];
      }
      return [1, "...", currentPage, "...", totalPages];
    }

    if (totalPages <= 7) {
      return createRange(1, totalPages);
    }

    if (currentPage <= 4) {
      let firstPages = createRange(1, 5);
      return [...firstPages, "...", totalPages];
    }

    if (currentPage >= totalPages - 3) {
      let lastPages = createRange(totalPages - 4, totalPages);
      return [1, "...", ...lastPages];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  const paginationRange = getPaginationRange();

  return (
    <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-9 w-full">
      <button
        onClick={() => handlePageClick(currentPage - 1)}
        disabled={currentPage === 1}
        className="min-[450px]:flex hidden items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
      >
        <HiArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <div className="w-full flex min-[450px]:justify-center justify-between items-center gap-1">
        {paginationRange.map((pageNumber, index) => {
          if (pageNumber === "...") {
            return (
              <span
                key={`dots-${index}`}
                className="w-10 h-10 flex items-center justify-center text-gray-400 text-sm"
              >
                ...
              </span>
            );
          }

          return (
            <button
              key={pageNumber}
              onClick={() => handlePageClick(pageNumber)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                currentPage === pageNumber
                  ? "bg-gray-100 text-black"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => handlePageClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="min-[450px]:flex hidden items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
      >
        <span className="hidden sm:inline">Next</span>
        <HiArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export default Pagination;