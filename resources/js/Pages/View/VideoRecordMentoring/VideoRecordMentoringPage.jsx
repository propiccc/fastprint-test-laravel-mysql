import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axios from "../../../Utils/ApiAxios";
import useDebounce from "../../../Hooks/useDebounce";
import { motion } from "framer-motion";

export default function VideoRecordMentoringPage() {

    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 9,
        search: "",
    });

    const debouncedSearch = useDebounce(searchTerm, 500);

    useEffect(() => {
        setPagination((prev) => ({
            ...prev,
            search: debouncedSearch,
            page: 1,
        }));
    }, [debouncedSearch]);

    const fetchVideoRecords = useCallback(async () => {
        const params = new URLSearchParams({
            page: pagination.page,
            limit: pagination.limit,
            search: pagination.search,
        });

        const res = await axios.get(
            `/api/v1/landing/video-record-mentoring?${params}`
        );

        return res.data.data;
    }, [pagination.page, pagination.limit, pagination.search]);

    const { data, isLoading, isFetching } = useQuery({
        queryKey: ["video-record-mentoring", pagination],
        queryFn: fetchVideoRecords,
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });

    const videos = useMemo(() => {
        if (!data?.data) return [];

        return data.data.map((item) => {

            const services = item.services;

            return {
                id: item.uuid || item.id,
                title: services?.title || services?.class_name || services?.poster_name || "Untitled",
                mentor: services?.mentor_name || services?.class_name || services?.poster_name || "Unknown",
                thumbnail: services?.mentor_image_path || services?.poster_image_path,
                duration: services?.duration || "N/A",
                serviceId: services?.uuid,
                serviceType: item.services_type,
                bookingId: item.id,
            };
        });
    }, [data]);

    // console.log("Videos:", videos);

    const paginationInfo = {
        currentPage: data?.current_page ?? 1,
        lastPage: data?.last_page ?? 1,
    };

    return (
        <div className="w-full min-h-screen bg-gray-50 py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-4">
                    Video Recording Mentoring
                </h1>

                <p className="text-gray-600 mb-8 max-w-2xl">
                    Exclusive mentoring recordings unlocked after successful
                    purchase.
                </p>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Search mentoring video..."
                    className="input input-bordered mb-10 w-72"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/* LOADING */}
                {(isLoading || isFetching) && (
                    <div className="text-center py-20">Loading...</div>
                )}

                {/* GRID */}
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {videos.length > 0 ? (
                        videos.map((video, index) => (
                            <motion.a
                                key={video.id}
                                onClick={() => navigate(`/video-mentoring/${video.serviceId}`)}
                                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden cursor-pointer"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <div className="relative h-48 bg-gray-200">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="w-full h-full object-cover"
                                    />
                                    {video.duration && video.duration !== "N/A" && (
                                        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                                            {video.duration}
                                        </span>
                                    )}
                                </div>

                                <div className="p-4">
                                    <h3 className="font-semibold line-clamp-2">
                                        {video.title}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Mentor: {video.mentor}
                                    </p>
                                </div>
                            </motion.a>
                        ))
                    ) : !isLoading && !isFetching ? (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">
                                No video recordings yet. Purchase a service to unlock exclusive mentoring recordings.
                            </p>
                        </div>
                    ) : null}
                </div>

                {/* PAGINATION */}
                <div className="flex justify-end gap-4 mt-10">
                    <button
                        disabled={paginationInfo.currentPage === 1}
                        className="btn btn-sm btn-outline"
                        onClick={() =>
                            setPagination((p) => ({ ...p, page: p.page - 1 }))
                        }
                    >
                        Prev
                    </button>

                    <span className="text-sm">
                        Page {paginationInfo.currentPage} of{" "}
                        {paginationInfo.lastPage}
                    </span>

                    <button
                        disabled={
                            paginationInfo.currentPage ===
                            paginationInfo.lastPage
                        }
                        className="btn btn-sm btn-outline"
                        onClick={() =>
                            setPagination((p) => ({ ...p, page: p.page + 1 }))
                        }
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
