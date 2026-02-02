import React, { useState, useEffect, useCallback, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import axios from "../../../Utils/ApiAxios"
import ServiceGrid from "../Components/ServiceGrid"
import ServicePagination from "../Components/ServicePagination"
import useDebounce from "../../../Hooks/useDebounce"
const WebinarSeries = () => {
  const navigate = useNavigate();

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    search: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 600);

  // Consume API Function
  const fetchData = useCallback(async () => {
    try {
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        search: pagination.search,
      });

      const response = await axios.get(`/api/v1/landing/webinar-series?${params}`);

      // Extract data from RestApi response
      return response.data.data;
    } catch (error) {
      console.error("Failed fetching webinar series:", error);
      throw error;
    }
  }, [pagination.page, pagination.limit, pagination.search]);


  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: [
      "webinar_series",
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
    setPagination(prev => ({
      ...prev,
      search: debouncedSearch,
      page: 1,
    }));
  }, [debouncedSearch]);


  const handlePaginationChange = useCallback((updates) => {
    setPagination(prev => ({ ...prev, ...updates }));
  }, []);

  const handlePageChange = useCallback(
    (page) => {
      if (page >= 1 && page <= (data?.last_page || 1)) {
        setPagination(prev => ({ ...prev, page }));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [data?.last_page]
  );


  const handleSearch = useCallback((e) => {
    const value = e.target.value;
    setSearchTerm(value);
  }, []);

//   const actionButtons = [
//     {
//       label: "Daftar Sekarang",
//       onClick: (item) => {
//         navigate("/checkout-services", {
//           state: {
//             service: {
//               uuid: item.uuid,
//               title: item.poster_name?.substring(0, 50) || "Webinar",
//               price: item.price || 0,
//               image: item.poster_image ? `http://localhost:8000/storage/${item.poster_image}` : '',
//               description: item.description,
//               terms: "Dilarang keras untuk merekam dan menyebarkan video hasil webinar ini ke platform apa pun.",
//             }
//           }
//         })
//       }
//     }
//   ];
  const actionButtons = [
    {
      label: "Daftar Sekarang",
      onClick: (item) => {
        navigate(`/checkout-services/webinar-series/${item.uuid}`)
      }
    }
  ];

  const cardData = useMemo(() => {
    if (!data?.data) return [];

    // Transform API data ke format ServiceGrid
    return data.data.map(item => ({
      id: item.uuid,
      uuid: item.uuid,
      title: item.poster_name?.substring(0, 50) || "Webinar",
      status: item.status_webinar,
      price: `Rp ${parseFloat(item.price || 0).toLocaleString('id-ID')}`,
      image: item.poster_image_path || item.poster_image_path,
      description: item.description,
      webinar_date: item.webinar_date,
      status: item.status_webinar,
      ...item
    }));
  }, [data]);

  console.log("Card Data:", cardData);

    const publishedCards = useMemo(() => {
    return cardData.filter(item => item.status === "published")
    }, [cardData]);

    const upcomingCards = useMemo(() => {
    return cardData.filter(item => item.status === "upcoming")
    }, [cardData]);

    const upcomingCard = useMemo(() => {
    return upcomingCards.map(item => ({
        ...item,
        image: null
    }));
    }, [upcomingCards]);

  const paginationInfo = useMemo(() => {
    return {
      currentPage: data?.current_page || 1,
      lastPage: data?.last_page || 1,
      total: data?.total || 0,
      perPage: data?.per_page || pagination.limit,
    };
  }, [data, pagination.limit]);

  return (
  <div className="px-4 sm:px-6 md:px-10 py-10 max-w-[95rem] mx-auto">
    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-center gap-3 mb-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-reka-primary whitespace-nowrap">
        Webinar Series
      </h2>
      <span className="flex-1 h-[2px] bg-black opacity-60"></span>
    </div>
          <p className="text-neutral-700 max-w-2xl mb-10">
        Rangkaian sesi belajar interaktif bareng para expert industri, dikurasi khusus buat ningkatin insight karier dan skillset kamu. Formatnya fleksibel, materi up-to-date, dan bisa jadi advantage nyata buat growth kamu.</p>

    {/* Search Bar */}
        <input
        type="text"
        placeholder="Cari webinar..."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full p-3 border rounded-lg mb-6"
        />

    {/* Error State */}
    {isError && (
      <div className="alert alert-error mb-6">
        <span>{error?.message || "Gagal mengambil data webinar"}</span>
      </div>
    )}

    {/* Loading State */}
    {isLoading && (
      <div className="flex justify-center items-center py-12">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )}

    {/* Empty State */}
    {!isLoading && !isError && cardData.length === 0 && (
      <div className="alert alert-info mb-6">
        <span>Tidak ada webinar yang tersedia</span>
      </div>
    )}

    {/* Upcoming Webinar */}
    {!isLoading && !isError && upcomingCards.length > 0 && (
    <>
        <h3 className="text-xl font-bold mt-10 mb-4 text-reka-primary">
        Webinar Mendatang (Upcoming)
        </h3>

    <ServiceGrid
        items={upcomingCard}
        // actionButtons={actionButtons}
        itemsPerPage={pagination.limit}
        currentPage={paginationInfo.currentPage}
        />
    </>
    )}

    {/* Webinar Grid */}
    {!isLoading && !isError && publishedCards.length > 0 && (
      <>
        <h3 className="text-xl font-bold mb-6 mt-6">
          Webinar yang Sedang Dibuka
        </h3>

        <ServiceGrid
        items={publishedCards}
        actionButtons={actionButtons}
        itemsPerPage={pagination.limit}
        currentPage={paginationInfo.currentPage}
        />

        {/* Pagination */}
        <ServicePagination
        currentPage={paginationInfo.currentPage}
        totalPages={paginationInfo.lastPage}
        onPageChange={handlePageChange}
        />
      </>
    )}
  </div>
);
}

export default WebinarSeries
