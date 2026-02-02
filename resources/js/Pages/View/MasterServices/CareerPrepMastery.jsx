import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "../../../Utils/ApiAxios";
import useDebounce from "../../../Hooks/useDebounce";

import ServiceGrid from "../Components/ServiceGrid";
import ServicePagination from "../Components/ServicePagination";

const CareerPrepMastery = () => {
    const navigate = useNavigate();

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 12,
        search: "",
        category: "",
    });

    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearch = useDebounce(searchTerm, 600);

    const fetchData = useCallback(async () => {
        const params = new URLSearchParams({
            page: pagination.page,
            limit: pagination.limit,
            search: pagination.search,
            ...(pagination.category && { category: pagination.category }),
        });

        try {
            const response = await axios.get(
                `/api/v1/landing/career-prep-mastery?${params}`
            );
            return response.data.data;
        } catch (error) {
            console.error("Failed fetching Career Prep Mastery:", error);
            throw error;
        }
    }, [pagination.page, pagination.limit, pagination.search]);

    const { data, isLoading, isError } = useQuery({
        queryKey: [
            "career_prep_mastery",
            pagination.page,
            pagination.limit,
            pagination.search,
            pagination.category,
        ],
        queryFn: fetchData,
        staleTime: 5 * 60 * 1000,
        retry: 2,
        refetchOnWindowFocus: false,
    });

    // Update search
    useEffect(() => {
        setPagination((prev) => ({
            ...prev,
            search: debouncedSearch,
            page: 1,
        }));
    }, [debouncedSearch]);

    const handlePaginationChange = (updates) => {
        setPagination((prev) => ({ ...prev, ...updates }));
    };

    const handleCategoryChange = (categoryUuid) => {
        setPagination((prev) => ({
            ...prev,
            category: categoryUuid,
            page: 1,
        }));
    };

    const { data: categories } = useQuery({
        queryKey: ["career_prep_categories"],
        queryFn: async () => {
            const res = await axios.get(
                "/api/v1/landing/career-prep-mastery-categories"
            );
            return res.data.data;
        },
        staleTime: 10 * 60 * 1000,
    });
    const handlePageChange = useCallback(
        (page) => {
            if (page >= 1 && page <= (data?.last_page || 1)) {
                setPagination((prev) => ({ ...prev, page }));
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        },
        [data?.last_page]
    );

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
    };

    const handleCheckout = (item) => {
        navigate(`/checkout-services/career-prep-mastery/${item.uuid}`);
    };

    const paginationInfo = useMemo(() => {
        return {
            currentPage: data?.current_page || 1,
            lastPage: data?.last_page || 1,
            total: data?.total || 0,
            perPage: data?.per_page || pagination.limit,
        };
    }, [data, pagination.limit]);

    const actionButtons = [
        {
            label: "Book Now",
            onClick: (item) => handleCheckout(item),
        },
    ];

    const groupedByCategory = useMemo(() => {
        if (!data?.data) return {};

        return data.data.reduce((acc, item) => {
            const category = item.category_career?.name || "Other";

            if (!acc[category]) acc[category] = [];
            acc[category].push(item);

            return acc;
        }, {});
    }, [data]);

    return (
        <div className="px-4 sm:px-6 md:px-10 py-10 max-w-[95rem] mx-auto">
            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-reka-primary whitespace-nowrap">
                    Career Prep Mastery
                </h2>
                <span className="flex-1 h-[2px] bg-black opacity-60"></span>
            </div>

            <p className="text-neutral-700 max-w-2xl mb-10">
                Program intensif yang dirancang buat bantu kamu naik kelas dalam
                perjalanan karier. Mulai dari penyusunan CV, personal branding,
                sampai simulasi interview—semuanya dipandu mentor profesional
                biar kamu makin siap bersaing di dunia kerja.
            </p>

            {/* SEARCH
      <input
        type="text"
        placeholder="Search class..."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full p-3 border rounded-lg mb-6"
      /> */}

            {!isLoading &&
                !isError &&
                Object.keys(groupedByCategory).length > 0 &&
                Object.entries(groupedByCategory).map(
                    ([categoryName, items]) => (
                        <div key={categoryName} className="mb-14">
                            <h3 className="text-2xl font-bold mb-4">
                                {categoryName}
                            </h3>
                            <div className="h-[2px] bg-black opacity-40 mb-6"></div>

                            <ServiceGrid
                                items={items.map((item) => ({
                                    id: item.uuid,
                                    uuid: item.uuid,
                                    title: item.class_name,
                                    mentor_name: item.mentor_name,
                                    image:
                                        item.mentor_image_path ||
                                        item.mentor_image,
                                    price: item.price,
                                    description: item.description,
                                    class_date: item.class_date,
                                    quota: item.quota,
                                }))}
                                actionButtons={actionButtons}
                                itemsPerPage={pagination.limit}
                                currentPage={paginationInfo.currentPage}
                            />
                        </div>
                    )
                )}
        </div>
    );
};

export default CareerPrepMastery;
