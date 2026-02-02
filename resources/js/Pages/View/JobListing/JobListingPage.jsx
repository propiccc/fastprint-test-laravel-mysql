import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "../../../Utils/ApiAxios";
import Hero from "../Components/HeroJobs";
import SearchBar from "../Components/SearchBar";
import FilterChips from "../Components/FilterChips";
import JobCountBar from "../Components/JobCounterBar";
import JobGrid from "../Components/JobGrid";
import SkeletonCard from "../Components/SkeletonCard";
import ServicePagination from "../Components/ServicePagination";
import useDebounce from "../../../Hooks/useDebounce";

const JobListingPage = () => {
    const navigate = useNavigate();
    const [filterType, setFilterType] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [view, setView] = useState("grid");
    const [bestMatchesOnly, setBestMatchesOnly] = useState(false);
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(searchTerm, 600);

    // Map filter names to API category values
    const getCategoryFilter = (filterType) => {
        const filterMap = {
            All: "",
            Internship: "internship",
            "Part-time": "contract",
            "Full-time": "full_time",
        };
        return filterMap[filterType] || "";
    };

    // Consume API Function
const fetchData = useCallback(async () => {
    try {
        // Build params object (not URLSearchParams)
        const params = {
            page: page,       // Axios will convert to string
            limit: 12,
        };

        if (debouncedSearch?.trim()) {
            params.search = debouncedSearch.trim();
        }

        const categoryFilter = getCategoryFilter(filterType);
        if (categoryFilter) {
            params.category = categoryFilter;
        }

        const response = await axios.get("/api/v1/landing/job-listings", {
            params, // ← Let Axios handle this
        });

        return response.data.data;
    } catch (error) {
        console.error("Failed fetching Job Listing:", error);
        throw error;
    }
}, [page, debouncedSearch, filterType]);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["job_listings", page, debouncedSearch, filterType],
        queryFn: fetchData,
        staleTime: 5 * 60 * 1000,
        retry: 2,
        refetchOnWindowFocus: false,
    });

    // Reset to page 1 when search or filter changes
    useEffect(() => {
        setPage(1);
    }, [debouncedSearch, filterType]);

    const handleSearch = useCallback((value) => {
        setSearchTerm(value);
    }, []);

    const handlePageChange = useCallback(
        (newPage) => {
            if (newPage >= 1 && newPage <= (data?.last_page || 1)) {
                setPage(newPage);
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        },
        [data?.last_page]
    );

    const cardData = useMemo(() => {
        if (!data?.data) return [];

        return data.data.map((item) => ({
            id: item.id,
            uuid: item.uuid,
            title: item.title,
            company: item.company_name,
            address: item.address,
            category: item.category,
            image: item.image_path,
            logo: item.logo_path,
            deadline: item.deadline,
        }));
    }, [data]);

    const paginationInfo = useMemo(() => {
        return {
            currentPage: data?.current_page || 1,
            lastPage: data?.last_page || 1,
            total: data?.total || 0,
            perPage: data?.per_page || 12,
        };
    }, [data]);

    return (
        <div className="min-h-screen bg-[color:var(--bg,#F9F8F5)]">
            <div className="pt-8 px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="max-w-7xl mx-auto p-6 min-h-screen"
                >
                    <Hero title="Find the job with the right manager" />

                    <div className="mt-6">
                        <SearchBar
                            value={searchTerm}
                            locationValue=""
                            onChangeValue={handleSearch}
                            onChangeLocation={() => {}}
                            onTypeSelect={() => {}}
                        />
                    </div>

                    <div className="mt-4">
                        <FilterChips
                            active={filterType}
                            onChange={setFilterType}
                        />
                    </div>

                    <div className="mt-4">
                        <JobCountBar
                            total={data?.total || 0}
                            bestMatchesOnly={bestMatchesOnly}
                            onToggleBest={() => setBestMatchesOnly((v) => !v)}
                            onSave={() => alert("Search saved ✨")}
                            view={view}
                            setView={setView}
                        />
                    </div>

                    {/* Error State */}
                    {isError && (
                        <div className="alert alert-error mt-6">
                            <span>
                                {error?.message ||
                                    "Gagal mengambil data lowongan kerja"}
                            </span>
                        </div>
                    )}

                    {/* Loading State */}
                    {isLoading && (
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <SkeletonCard key={i} />
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {!isLoading && !isError && cardData.length === 0 && (
                        <div className="alert alert-info mt-6">
                            <span>Tidak ada lowongan kerja yang tersedia</span>
                        </div>
                    )}

                    {/* Job Grid */}
                    {!isLoading && !isError && cardData.length > 0 && (
                        <div className="mt-6">
                            <JobGrid
                                jobs={cardData}
                                view={view}
                                onView={(job) =>
                                    navigate(`/job-listing-detail/${job.uuid}`)
                                }
                            />

                            {/* Pagination */}
                            <ServicePagination
                                currentPage={paginationInfo.currentPage}
                                totalPages={paginationInfo.lastPage}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default JobListingPage;
