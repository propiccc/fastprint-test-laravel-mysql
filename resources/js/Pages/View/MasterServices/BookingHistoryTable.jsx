import { Fragment, useState, useMemo, useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, CreditCard } from "lucide-react";
import moment from "moment";
import axios from "../../../Utils/ApiAxios";
import useDebounce from "../../../Hooks/useDebounce";

const statusColors = {
    paid: "badge-success badge-soft",
    waiting_payment: "badge-warning badge-soft",
    unpaid: "badge-neutral",
    expired: "badge-error badge-soft",
};

const resolveServiceType = (item) =>
    item.services_type?.split("\\").pop() ?? "-";

const resolveHostName = (item) => {
    const type = resolveServiceType(item);

    switch (type) {
        case "WebinarSeries":
            return item.services?.poster_name ?? "-";
        case "CareerPrepMastery":
            return item.services?.class_name ?? "-";
        case "CareerConsultation":
            return item.services?.mentor_name ?? "-";
        default:
            return "-";
    }
};

const whatsappLink = (item) => {
    const type = resolveServiceType(item);

    switch (type) {
        case "WebinarSeries":
            return item.services?.link_wa ?? "-";
        case "CareerPrepMastery":
            return item.services?.link_wa ?? "-";
        case "CareerConsultation":
            return item.services?.link_wa ?? "-";
        default:
            return "-";
    }
};

const labelsType = (servicesType) => {
    const type = servicesType?.split("\\").pop();

    switch (type) {
        case "WebinarSeries":
            return "Webinar";
        case "CareerConsultation":
            return "Mentor";
        case "CareerPrepMastery":
            return "Class";
        default:
            return "Name";
    }
};

const resolveBatch = (item) => {
    return item.services?.batch ?? item.services?.batch_name ?? null;
};

const BookingHistoryTable = () => {
    const [expanded, setExpanded] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 5,
        search: "",
    });

    const debouncedSearch = useDebounce(searchTerm, 600);

    useEffect(() => {
        setPagination((prev) => ({
            ...prev,
            search: debouncedSearch,
            page: 1,
        }));
    }, [debouncedSearch]);

    const fetchBookingHistory = useCallback(async () => {
        const params = new URLSearchParams({
            page: pagination.page,
            limit: pagination.limit,
            search: pagination.search,
        });

        const res = await axios.get(
            `/api/v1/landing/booking-history?${params}`
        );

        return res.data.data;
    }, [pagination]);

    const { data, isLoading, isFetching } = useQuery({
        queryKey: ["booking_history", pagination],
        queryFn: fetchBookingHistory,
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: false,
    });

    const rows = useMemo(() => {
        if (!data?.data) return [];

        return data.data.map((item) => ({
            id: item.uuid,
            serviceType: resolveServiceType(item),
            programName: resolveServiceType(item),
            hostName: resolveHostName(item),
            batch: resolveBatch(item),
            labelType: labelsType(item.services_type),

            paymentMethod: item.transaction?.payment_channel ?? "-",
            amount: Number(item.services?.price ?? 0),
            status: item.transaction?.payment_status ?? "unpaid",
            bookingDate: item.created_at,
            whatsappLink: whatsappLink(item),

            paymentLink: item.transaction?.payment_link ?? null,
            invoice: item.transaction?.kode_transaksi ?? "-",
        }));
    }, [data]);

    const paginationInfo = {
        currentPage: data?.current_page ?? 1,
        lastPage: data?.last_page ?? 1,
    };

    const toggleExpand = (id) =>
        setExpanded((prev) => (prev === id ? null : id));

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Booking History</h1>

            {/* SEARCH */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search booking..."
                    className="input input-bordered w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* TABLE */}
            <div className="relative overflow-x-auto rounded-xl border bg-white shadow-sm">
                {(isLoading || isFetching) && (
                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
                        <span className="loading loading-spinner loading-lg" />
                    </div>
                )}

                <table className="table">
                    <thead className="bg-base-200">
                        <tr>
                            <th>Program</th>
                            <th>Payment</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {!rows.length && !isLoading && (
                            <tr>
                                <td colSpan={5} className="text-center py-8">
                                    No booking history
                                </td>
                            </tr>
                        )}

                        {rows.map((row) => (
                            <Fragment key={row.id}>
                                <tr>
                                    <td>
                                        <div className="font-semibold">
                                            {row.programName}
                                        </div>
                                        <div className="text-xs opacity-60">
                                            {row.invoice}
                                        </div>
                                    </td>

                                    <td>{row.paymentMethod}</td>

                                    <td>
                                        Rp {row.amount.toLocaleString("id-ID")}
                                    </td>

                                    <td>
                                        <span
                                            className={`badge ${
                                                statusColors[row.status]
                                            }`}
                                        >
                                            {row.status}
                                        </span>
                                    </td>

                                    <td className="flex gap-2 justify-center">
                                        {row.paymentLink && (
                                            <a
                                                href={row.paymentLink}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn btn-xs btn-outline btn-success"
                                            >
                                                <CreditCard size={14} />
                                            </a>
                                        )}
                                        <button
                                            className="btn btn-xs btn-ghost"
                                            onClick={() => toggleExpand(row.id)}
                                        >
                                            {expanded === row.id ? (
                                                <ChevronUp />
                                            ) : (
                                                <ChevronDown />
                                            )}
                                        </button>
                                    </td>
                                </tr>

                                <tr>
                                    <td colSpan={5} className="p-0">
                                        <AnimatePresence>
                                            {expanded === row.id && (
                                                <motion.div
                                                    initial={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        height: "auto",
                                                        opacity: 1,
                                                    }}
                                                    exit={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    transition={{
                                                        duration: 0.25,
                                                    }}
                                                    className="border-t bg-base-100"
                                                >
                                                    <div className="p-6 grid md:grid-cols-2 gap-6">
                                                        <div>
                                                            <h3 className="font-semibold mb-2">
                                                                Program Details
                                                            </h3>
                                                            <p>
                                                                <strong>
                                                                    {
                                                                        row.labelType
                                                                    }
                                                                    :
                                                                </strong>{" "}
                                                                {row.hostName}
                                                            </p>
                                                            {row.batch && (
                                                                <p>
                                                                    <strong>
                                                                        Batch:
                                                                    </strong>{" "}
                                                                    {row.batch}
                                                                </p>
                                                            )}
                                                            <p>
                                                                <strong>
                                                                    Whatsapp
                                                                    Link:
                                                                </strong>{" "}
                                                                <a target="_blank" href={row.whatsappLink} rel="noreferrer" className="link link-primary">Disini</a>
                                                            </p>
                                                        </div>

                                                        <div>
                                                            <h3 className="font-semibold mb-2">
                                                                Booking Info
                                                            </h3>
                                                            <p>
                                                                <strong>
                                                                    Date:
                                                                </strong>{" "}
                                                                {
                                                                    moment(row.bookingDate).format("MMMM DD YYYY, h:mm:ss")
                                                                }
                                                            </p>
                                                            <p>
                                                                <strong>
                                                                    Payment:
                                                                </strong>{" "}
                                                                {
                                                                    row.paymentMethod
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </td>
                                </tr>
                            </Fragment>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-end gap-3 mt-6">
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
                        paginationInfo.currentPage === paginationInfo.lastPage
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
    );
};

export default BookingHistoryTable;
