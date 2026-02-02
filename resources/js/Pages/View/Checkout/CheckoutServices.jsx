import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "../../../Utils/ApiAxios";
import { useMutation } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";

const CheckoutServices = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { type, uuid } = useParams();

    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const paymentMutation = useMutation({
        mutationFn: useCallback(
            async (data) => {
                const formDataToSend = new FormData();
                const url = `/api/v1/transaction/${uuid}/payment-link`;

                // Append form data
                Object.entries(data).forEach(([key, value]) => {
                    if (value !== null && value !== undefined) {
                        formDataToSend.append(key, value);
                    }
                });

                const response = await axios.post(url, formDataToSend, {
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                return response.data;
            },
            [type, uuid]
        ),

        onSuccess: useCallback((data) => {
            toast.success("Payment Created");
            window.open(data.data.payment_link, "_blank");
        }, []),

        onError: useCallback((error) => {
            const errorMessage = error.response.data.message;
            toast.error(errorMessage);
        }, []),
    });

    const handleSubmit = useCallback(() => {
        if (paymentMutation.isPending) return;
        paymentMutation.mutate({ service_type: type });
    }, [paymentMutation]);

    useEffect(() => {
        if (!type || !uuid) {
            setError("Type and UUID are required");
            setLoading(false);
            return;
        }

        const fetchService = async () => {
            try {
                setError(null);
                setLoading(true);
                const response = await axios.get(
                    `/api/v1/landing/checkout-services/${type}/${uuid}`
                );
                const serviceData = response.data.data || response.data;
                setService(serviceData);
            } catch (error) {
                const errorMsg =
                    error.response?.data?.message ||
                    error.message ||
                    "Failed to load service";
                console.error("Failed fetching service detail:", errorMsg);
                setError(errorMsg);
            } finally {
                setLoading(false);
            }
        };

        fetchService();
    }, [type, uuid]);

    const data = service || location.state?.service || "";

    const formatPrice = (price) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);

    if (loading) return <div className="p-10 text-center">Loading...</div>;

    if (error) {
        return (
            <div className="p-10 text-center">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <p className="text-red-600 font-semibold mb-2">
                        Error Loading Service
                    </p>
                    <p className="text-red-500 text-sm mb-4">{error}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="w-full rounded-xl overflow-hidden shadow-sm">
                        <img
                            src={data.image}
                            alt={data.title}
                            className="w-full h-64 md:h-80 object-cover"
                        />
                    </div>

                    <div className="">
                        <h1 className="text-2xl md:text-3xl font-bold">
                            {data.title}
                        </h1>
                        <p className="text-xl font-bold mb-4">
                            {formatPrice(data.price)}
                        </p>
                        <p className="text-lg">Tanggal : {data.date}</p>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-semibold text-lg">
                            Deskripsi Program
                        </h3>
                        <p className="text-neutral-700 text-sm">
                            {data.description}
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-semibold text-lg">Ketentuan</h3>
                        <p className="text-neutral-700 text-sm">{data.terms}</p>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="lg:col-span-1">
                    <div className="border p-6 rounded-2xl shadow-sm sticky top-6">
                        <p className="text-sm text-neutral-500 mb-4">
                            RINGKASAN PROGRAM
                        </p>
                        <p className="font-semibold text-sm">{data.title}</p>
                        <p className="text-sm">Tanggal : {data.date}</p>

                        <div className="flex justify-between mt-4 font-semibold text-lg">
                            <span>Total</span>
                            <span>{formatPrice(data.price)}</span>
                        </div>

                        <button
                            onClick={() => handleSubmit()}
                            className="w-full bg-reka-primary text-white py-2 rounded-lg font-semibold mt-4"
                        >
                            Lanjut Ke Pembayaran
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutServices;
