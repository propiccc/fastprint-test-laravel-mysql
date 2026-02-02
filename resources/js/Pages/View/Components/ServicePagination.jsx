import React from "react";

const ServicePagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mt-10">
      <button
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        className="px-3 py-1 text-sm sm:text-base font-medium hover:bg-gray-100 rounded transition"
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`
            px-3 py-1 rounded text-sm sm:text-base font-medium transition
            ${
              currentPage === i + 1
                ? "bg-reka-primary text-white"
                : "hover:bg-gray-100"
            }
          `}
        >
          {i + 1}
        </button>
      ))}

      <button
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        className="px-3 py-1 text-sm sm:text-base font-medium hover:bg-gray-100 rounded transition"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default ServicePagination;
