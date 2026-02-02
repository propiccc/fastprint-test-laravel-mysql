import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "../../../Utils/ApiAxios";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import moment from "moment";
import {
    ArrowsUpDownIcon,
    FolderIcon,
    FunnelIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
} from "@heroicons/react/24/solid";

// Components
import TableLoading from "../../../Components/Loading/TableLoading";
import Form from "./Form";
import Select from "react-select";
import FormatRp from "../../../Components/Format/FormatRp";
import useDebounce from "../../../Hooks/useDebounce";

// Constants
const PAGINATION_LIMITS = [10, 50, 100];
const INITIAL_PAGINATION = {
    limit: 10,
    search: "",
    page: 1,
    direction: "desc",
    order: "created_at",
    start_date: "",
    status: "",
    end_date: "",
};

const Index = () => {
    // State management
    const [isBlocked, setIsBlocked] = useState(false);
    const [isEditBlocked, setIsEditBlocked] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [formState, setFormState] = useState({
        isOpen: false,
        type: "create",
        editData: null,
    });
    const [pagination, setPagination] = useState(INITIAL_PAGINATION);
    const [Options, setOptions] = useState({
        status: [],
    });

    // Debounced search
    const debouncedSearch = useDebounce(searchTerm, 600);

    // API functions
    const fetchData = useCallback(async () => {
        const params = new URLSearchParams({
            page: pagination.page,
            limit: pagination.limit,
            search: pagination.search,
            order: pagination.order,
            direction: pagination.direction,
            status: pagination.status,
            search: pagination.search,
            ...(pagination.start_date && { start_date: pagination.start_date }),
            ...(pagination.end_date && { end_date: pagination.end_date }),
        });

        const response = await axios.get(`/api/v1/product?${params}`);
        return response.data;
    }, [pagination]);

    const fetchById = useCallback(async (uuid) => {
        const response = await axios.post(`/api/v1/product/${uuid}/show`);
        return response.data.data;
    }, []);

    const DeleteData = useCallback(async (uuid) => {
        const response = await axios.delete(`/api/v1/product/${uuid}/delete`);
        return response.data;
    }, []);

    // React Query
    const { data, isPending, isLoading, isError, refetch } = useQuery({
        queryKey: ["product", pagination],
        queryFn: fetchData,
        staleTime: 1000 * 30, // 30 seconds
        retry: 2,
        refetchOnWindowFocus: false,
    });

    // Event handlers
    const handleSort = useCallback((column) => {
        setPagination((prev) => {
            const isSameColumn = prev.order === column;
            const newDirection =
                isSameColumn && prev.direction === "asc" ? "desc" : "asc";

            return {
                ...prev,
                order: column,
                direction: newDirection,
            };
        });
    });

    const handleCreate = useCallback(() => {
        setFormState({
            isOpen: true,
            type: "create",
            editData: null,
        });
    }, []);

    const handleEdit = useCallback(
        async (uuid) => {
            if (isEditBlocked) return;

            setFormState((prev) => ({ ...prev, isOpen: false }));
            setIsEditBlocked(true);

            const loadingToast = toast.loading("Loading data...");

            try {
                const editData = await fetchById(uuid);

                setFormState({
                    isOpen: true,
                    type: "update",
                    editData: editData,
                });
            } catch (error) {
                toast.error(
                    error.response?.data?.message || "Failed to fetch data",
                );
                setFormState({
                    isOpen: false,
                    type: "create",
                    editData: null,
                });
            } finally {
                setIsEditBlocked(false);
                toast.remove(loadingToast);
            }
        },
        [isEditBlocked, fetchById],
    );

    const handleDelete = useCallback(
        async (uuid) => {
            const result = await Swal.fire({
                title: "Apakah Anda Yakin?",
                text: "Data yang dihapus tidak dapat dikembalikan!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Ya, Hapus!",
                cancelButtonText: "Batal",
            });

            if (!result.isConfirmed) return;

            setIsBlocked(true);
            setFormState((prev) => ({
                ...prev,
                isOpen: false,
                editData: null,
            }));

            try {
                const response = await DeleteData(uuid);
                toast.success(response.message || "Data deleted successfully");
                refetch();
            } catch (error) {
                toast.error(
                    error.response?.data?.message || "Failed to delete data",
                );
            } finally {
                setIsBlocked(false);
            }
        },
        [DeleteData, refetch],
    );

    const handlePaginationChange = useCallback((updates) => {
        setPagination((prev) => ({ ...prev, ...updates }));
    }, []);

    const handleFilterApply = useCallback(() => {
        setPagination((prev) => ({ ...prev, page: 1 }));
    }, []);

    const handleChangeSelect = useCallback(
        (name, value) => {
            setPagination((prev) => {
                const newData = { ...prev, [name]: value };
                return newData;
            });
        },
        [pagination],
    );

    const handlePageChange = useCallback(
        (page) => {
            if (page >= 1 && page <= (data?.data?.last_page || 1)) {
                handlePaginationChange({ page });
            }
        },
        [data?.data?.last_page, handlePaginationChange],
    );

    // Effects
    useEffect(() => {
        setPagination((prev) => ({
            ...prev,
            search: debouncedSearch,
            page: 1,
        }));
    }, [debouncedSearch]);

    useEffect(() => {
        const fetchData = async () => {
            setIsBlocked(true);
            try {
                const [statusRes] = await Promise.all([
                    axios.get("/api/v1/select/status"),
                ]);

                setOptions((e) => ({
                    ...e,
                    status: statusRes.data?.data || [],
                }));
            } catch (err) {
                setIsBlocked(false);
                console.error("Failed to load dependencies:", err);
                toast.error("Failed to load dependencies");
            } finally {
                setIsBlocked(false);
            }
        };
        fetchData();
    }, []);

    // Memoized values
    const tableData = useMemo(() => {
        return data?.data?.data || [];
    }, [data]);

    const paginationInfo = useMemo(() => {
        return {
            currentPage: data?.data?.current_page || 1,
            lastPage: data?.data?.last_page || 1,
            links: data?.data?.links || [],
        };
    }, [data]);

    // Render functions
    const renderPaginationButtons = useMemo(() => {
        if (!data?.data?.links) return null;

        return (
            <ul className="flex flex-wrap text-sm">
                <li>
                    <button
                        onClick={() =>
                            handlePageChange(paginationInfo.currentPage - 1)
                        }
                        disabled={paginationInfo.currentPage === 1}
                        className="flex items-center justify-center px-2 h-7 leading-tight text-[#00092b] bg-white border border-e-0 border-gray-300 rounded-s-sm hover:bg-[#001664] transition-all duration-500 active:scale-95 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>
                </li>

                {paginationInfo.links.slice(1, -1).map((link, index) => (
                    <li key={index}>
                        <button
                            onClick={() =>
                                link.url &&
                                handlePageChange(parseInt(link.label))
                            }
                            disabled={!link.url}
                            className={`flex items-center justify-center px-2 h-7 leading-tight border border-gray-300 hover:bg-[#001664] transition-all duration-500 active:scale-95 hover:text-white ${
                                link.active
                                    ? "bg-[#001664] text-white"
                                    : "text-[#00092b] bg-white"
                            } ${!link.url ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                            {link.label}
                        </button>
                    </li>
                ))}

                <li>
                    <button
                        onClick={() =>
                            handlePageChange(paginationInfo.currentPage + 1)
                        }
                        disabled={
                            paginationInfo.currentPage ===
                            paginationInfo.lastPage
                        }
                        className="flex items-center justify-center px-2 h-7 leading-tight text-[#001664] bg-white border border-gray-300 rounded-e-sm hover:bg-[#001664] transition-all duration-500 active:scale-95 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </li>
            </ul>
        );
    }, [data?.data?.links, paginationInfo, handlePageChange]);

    // ? Render Table Component
    const OrderHeadComponent = ({ name, order }) => {
        return (
            <div className="flex gap-x-4 items-center">
                <span>{name}</span>
                <ArrowsUpDownIcon
                    onClick={() => handleSort(order)}
                    className="text-white h-4 cursor-pointer hover:text-gray-300 transition-colors"
                />
            </div>
        );
    };

    const renderTableHead = useMemo(() => {
        return (
            <thead className="sticky top-0 bg-[#101453] text-white z-10">
                <tr>
                    <th className="py-3 text-center w-[50px] whitespace-nowrap">
                        No.
                    </th>
                    <th className="py-3 text-start w-[150px] whitespace-nowrap">
                        <OrderHeadComponent
                            name="Nama Produk"
                            order="nama_produk"
                        />
                    </th>
                    <th className="py-3 text-start w-[150px] whitespace-nowrap">
                        <OrderHeadComponent name="Harga" order="harga" />
                    </th>
                    <th className="py-3 text-start w-[150px] whitespace-nowrap">
                        <OrderHeadComponent name="Category" order="category" />
                    </th>
                    <th className="py-3 text-start w-[150px] whitespace-nowrap">
                        <OrderHeadComponent name="Status" order="status" />
                    </th>
                    <th className="py-3 text-start w-[150px] whitespace-nowrap">
                        <OrderHeadComponent
                            name="Created At"
                            order="created_at"
                        />
                    </th>
                    <th className="py-3 text-center w-[150px] whitespace-nowrap">
                        Actions
                    </th>
                </tr>
            </thead>
        );
    }, []);

    const renderTableRows = useMemo(() => {
        if (isLoading) {
            return <TableLoading colSpan={5} />;
        }

        if (isError || tableData.length === 0) {
            return (
                <tr className="border-b">
                    <td
                        colSpan={5}
                        className="py-4 text-center whitespace-nowrap text-md font-semibold"
                    >
                        {isError
                            ? "Something went wrong!"
                            : "No data available"}
                    </td>
                </tr>
            );
        }

        return tableData.map((item, index) => (
            <tr key={item.uuid || index} className="border-b hover:bg-gray-50">
                <td className="py-2 text-center whitespace-nowrap">
                    {(paginationInfo.currentPage - 1) * pagination.limit +
                        index +
                        1}
                </td>
                <td className="py-2 text-start whitespace-nowrap">
                    {item.nama_produk}
                </td>
                <td className="py-2 text-start whitespace-nowrap">
                    <FormatRp value={item.harga} />
                </td>
                <td className="py-2 text-start whitespace-nowrap">
                    {item.category.nama_kategory}
                </td>
                <td className="py-2 text-start whitespace-nowrap">
                    {item.status.nama_status}
                </td>
                {/* <td className="py-2 text-start whitespace-nowrap">{item.email}</td> */}
                <td className="py-2 text-start whitespace-nowrap">
                    {moment(item.created_at).format("MMMM DD YYYY, h:mm:ss")}
                </td>
                <td className="py-2 text-center whitespace-nowrap">
                    <div className="flex gap-x-1 justify-center">
                        <button
                            onClick={() => handleEdit(item.uuid)}
                            disabled={isEditBlocked}
                            className="btn btn-sm btn-outline btn-warning disabled:opacity-50"
                            title="Edit Data"
                        >
                            <PencilSquareIcon className="h-[15px]" />
                        </button>
                        <button
                            onClick={() => handleDelete(item.uuid)}
                            disabled={isBlocked}
                            className="btn btn-sm btn-outline btn-error disabled:opacity-50"
                            title="Delete Data"
                        >
                            <TrashIcon className="h-[15px]" />
                        </button>
                    </div>
                </td>
            </tr>
        ));
    }, [
        isLoading,
        isError,
        tableData,
        paginationInfo.currentPage,
        pagination.limit,
        handleEdit,
        handleDelete,
        isEditBlocked,
        isBlocked,
    ]);

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex justify-between bg-white text-black border-b-[1px] border-white items-center bg-neutral-100 rounded-t-sm px-4 p-2 my-1">
                <nav className="breadcrumbs text-sm">
                    <ul>
                        <li>
                            <a>Home</a>
                        </li>
                        <li>
                            <a>Master</a>
                        </li>
                        <li>Permission Management</li>
                    </ul>
                </nav>

                {!formState.isOpen && (
                    <button
                        onClick={handleCreate}
                        className="btn btn-sm btn-outline border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white"
                    >
                        Create
                        <PlusIcon className="h-[15px] font-bold" />
                    </button>
                )}
            </div>

            {/* Form */}
            {formState.isOpen && (
                <Form
                    Type={formState.type}
                    DataEdit={formState.editData}
                    setFormToggle={(isOpen) =>
                        setFormState((prev) => ({ ...prev, isOpen }))
                    }
                />
            )}

            {/* Main Content */}
            <div className="bg-white p-4 flex-1 overflow-hidden">
                <div className="flex flex-col h-full">
                    {/* Controls */}
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                        {/* Show dropdown */}
                        <div className="flex items-center gap-2">
                            <label htmlFor="show">Show:</label>
                            <select
                                id="show"
                                className="border border-gray-400 p-1 rounded-sm"
                                value={pagination.limit}
                                onChange={(e) =>
                                    handlePaginationChange({
                                        limit: parseInt(e.target.value),
                                        page: 1,
                                    })
                                }
                            >
                                {PAGINATION_LIMITS.map((limit) => (
                                    <option key={limit} value={limit}>
                                        {limit}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Search and Filter */}
                        <div className="flex gap-x-2">
                            <div className="flex items-center gap-2">
                                <label htmlFor="search">Search:</label>
                                <input
                                    id="search"
                                    type="text"
                                    placeholder="Search"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    className="border px-2 py-1 rounded-sm border-gray-400 w-[200px]"
                                />
                            </div>

                            {/* Filter Dropdown */}
                            <div className="dropdown dropdown-end bg-white z-30">
                                <label
                                    tabIndex={0}
                                    className="btn btn-sm btn-outline btn-primary normal-case gap-2"
                                >
                                    <FunnelIcon className="h-[15px]" />
                                    Filter
                                </label>
                                <div
                                    tabIndex={0}
                                    className="dropdown-content z-[1] mt-2 p-4 shadow bg-base-100 rounded-box w-fit border"
                                >
                                    <div className="font-semibold">
                                        Date Range Filter
                                    </div>
                                    <div className="divider my-1"></div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text text-black">
                                                Status
                                            </span>
                                        </label>
                                        <div className="mb-3">
                                            <Select
                                                options={Options.status}
                                                value={
                                                    pagination?.status != null
                                                        ? Options.status?.find(
                                                              (item) =>
                                                                  item.value ==
                                                                  pagination?.status,
                                                          )
                                                        : null
                                                }
                                                onChange={(opt) =>
                                                    handleChangeSelect(
                                                        "status",
                                                        opt?.value,
                                                    )
                                                }
                                                placeholder="Select category"
                                            />
                                        </div>
                                        <label className="label">
                                            <span className="label-text text-black">
                                                Date Range
                                            </span>
                                        </label>
                                        <div className="flex mt-1 gap-x-2 items-center">
                                            <input
                                                type="date"
                                                className="input input-bordered input-sm"
                                                value={pagination.start_date}
                                                onChange={(e) =>
                                                    handlePaginationChange({
                                                        start_date:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                            <span>to</span>
                                            <input
                                                type="date"
                                                className="input input-bordered input-sm"
                                                value={pagination.end_date}
                                                onChange={(e) =>
                                                    handlePaginationChange({
                                                        end_date:
                                                            e.target.value,
                                                    })
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="divider"></div>
                                    <div className="flex mt-3 gap-2">
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={handleFilterApply}
                                        >
                                            Apply
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline"
                                            onClick={() => {
                                                setPagination(
                                                    INITIAL_PAGINATION,
                                                );
                                                setSearchTerm("");
                                            }}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="divider my-1"></div>

                    {/* Table */}
                    <div className="flex-1 overflow-hidden">
                        <div className="h-full overflow-auto">
                            <table className="min-w-full text-sm text-left text-gray-700 table-sm">
                                {renderTableHead}
                                <tbody>{renderTableRows}</tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer with Pagination */}
            <div className="flex flex-wrap justify-between bg-white text-black rounded-b-sm px-3 p-2 items-center border-t">
                <div>
                    <span className="text-sm font-semibold">
                        Page {paginationInfo.currentPage} of{" "}
                        {paginationInfo.lastPage}
                        {tableData.length > 0 && (
                            <span className="ml-2 text-gray-600">
                                ({tableData.length} entries)
                            </span>
                        )}
                    </span>
                </div>
                <nav>{renderPaginationButtons}</nav>
            </div>
        </div>
    );
};

export default Index;
