import React from "react";
import ServiceCard from "./ServiceCard";

const ServiceGrid = ({ items, onCardClick, actionButtons, itemsPerPage, currentPage }) => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div
            className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-5 sm:gap-6 lg:gap-8
      "
        >
            {currentItems.map((item, idx) => (
                <>
                    <ServiceCard
                        key={idx}
                        item={item}
                        index={idx}
                        onCardClick={() => onCardClick && onCardClick(item)}
                        actionButtons={actionButtons?.map(btn => ({
                            ...btn,
                            onClick: () => btn.onClick(item)
                        }))}
                    />
                </>
            ))}
        </div>
    );
};

export default ServiceGrid;
