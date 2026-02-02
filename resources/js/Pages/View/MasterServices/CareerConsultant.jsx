import { useEffect, useState, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "../../../Utils/ApiAxios";

import useDebounce from "../../../Hooks/useDebounce";
import MentorCard from "../Components/MentorCard";
import MentorModal from "../Components/MentorModal";
import ServicePagination from "../Components/ServicePagination";

import { labelTheme } from "flowbite-react";

const CareerConsultation = () => {
    const navigate = useNavigate();

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 12,
        search: "",
    });

    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearch = useDebounce(searchTerm, 600);
    const fetchData = useCallback(async () => {
        try {
            const params = new URLSearchParams({
                page: pagination.page,
                limit: pagination.limit,
                search: pagination.search,

            });

            const response = await axios.get(
                `/api/v1/landing/career-consultant?${params}`
            );
            return response.data.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    "Failed fetching career consultants"
            );
        }
    }, [pagination.page, pagination.limit, pagination.search]);

    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: [
            "career_consultant",
            pagination.page,
            pagination.limit,
            pagination.search,
        ],
        queryFn: fetchData,
        staleTime: 5 * 60 * 1000,
        retry: 2,
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        setPagination((prev) => ({
            ...prev,
            search: debouncedSearch,
            page: 1,
        }));
    }, [debouncedSearch]);

    const handlePaginationChange = useCallback((updates) => {
        setPagination((prev) => ({
            ...prev,
            ...updates,
        }));
    }, []);

    const handlePageChange = useCallback(
        (page) => {
            if (page >= 1 && page <= (data?.last_page || 1)) {
                setPagination((prev) => ({ ...prev, page }));
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        },
        [data?.last_page]
    );
    const habdlePageChange = useCallback(
        (page) => {
            if (page >= 1 && page <= (data?.last_page || 1)) {
                setPagination((prev) => ({ ...prev, page }));
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        },
        [data?.last_page]
    );

    const handleSearch = useCallback((e) => {
        const value = e.target.value;
        setSearchTerm(value);
    }, []);

    const handleCheckout = (item) => {
        navigate(`/checkout-services/career-consultation/${item.uuid}`);
    };

    const actionButtons = [
        {
            label: "Book Now",
            onClick: (item) => handleCheckout(item),
        },
    ];
    const [selectedMentor, setSelectedMentor] = useState(null);

    const cardData = useMemo(() => {
        if (!data?.data) return [];

        return data.data.map((item) => ({
            id: item.id,
            uuid: item.uuid,
            name: item.mentor_name,
            background: item.background_story,
            price: item.price,
            image: item.mentor_image_path,
            position: item.position,
            specialization: item.specialization,
            experience: item.experience_years
                ? `${item.experience_years} Tahun`
                : "Belum ada pengalaman",
        }));
    }, [data]);

    const paginationInfo = useMemo(() => {
        return {
            currentPage: data?.current_page || 1,
            totalPage: data?.last_page || 1,
            total: data?.total || 0,
            perPage: data?.per_page || pagination.limit,
        };
    }, [data, pagination.limit]);

    return (
        <div className="px-4 sm:px-6 md:px-10 py-10 max-w-[95rem] mx-auto">
            {/* SECTION TITLE */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-reka-primary whitespace-nowrap">
                    Career Consultation
                </h2>
                <span className="flex-1 h-[2px] bg-black opacity-60"></span>
            </div>
            <p className="text-neutral-700 max-w-2xl mb-10">
                Layanan konsultasi karier dengan mentor berpengalaman untuk
                bantu kamu menentukan arah karier, upgrade skill, dan menyiapkan
                portfolio yang lebih matang.
            </p>

            {/* Search Bar */}
            <input
                type="text"
                placeholder="Cari Konsultasi..."
                value={searchTerm}
                onChange={handleSearch}
                className="input input-bordered w-full max-w-md mb-6"
            />

            {/* Empty State */}
            {!isLoading && !isError && cardData.length === 0 && (
                <div className="alert alert-info mb-6">
                    <span>Tidak ada konsultasi yang tersedia</span>
                </div>
            )}

            {/* MENTOR LIST */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cardData.map((mentor) => (
                    <MentorCard
                        key={mentor.id}
                        actionButtons={actionButtons}
                        handleGetDetail={(item) => handleCheckout(item)}
                        mentor={mentor}
                        onMore={() => setSelectedMentor(mentor)}
                    />
                ))}
            </div>

            {/* MODAL */}
            {selectedMentor && (
                <MentorModal
                    mentor={selectedMentor}
                    actionButtons={actionButtons}
                    onClose={() => setSelectedMentor(null)}
                    onBook={() =>
                        navigate(
                            `/checkout-services/career-consultation/${selectedMentor.uuid}`
                        )
                    }
                />
            )}

            {/* Pagination */}
            <ServicePagination
                currentPage={paginationInfo.currentPage}
                totalPages={paginationInfo.lastPage}
                onPageChange={handlePageChange}
            />
        </div>
    );
};

export default CareerConsultation;
