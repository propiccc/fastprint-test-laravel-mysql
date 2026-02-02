import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle } from "lucide-react";
import TemplateCard from "../Components/ResumeComponents/TemplateCard";
import ResumeCard from "../Components/ResumeComponents/ResumeCard";
import DeleteModal from "../Components/ResumeComponents/DeleteModal";
import sampleTemplate from "../sampleData";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "../../../Utils/ApiAxios";

const STORAGE_KEY = "resume_data"; // localStorage simulation

const ResumeBuilder = () => {
    const navigate = useNavigate();
    const [resumes, setResumes] = useState([]);
    const [isDeleting, setIsDeleting] = useState(null); // id to delete
    const [showLimitAlert, setShowLimitAlert] = useState(false);
    const queryClient = useQueryClient();

    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            try {
                setResumes(JSON.parse(raw));
            } catch {
                setResumes([]);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
        setShowLimitAlert(resumes.length >= 3);
    }, [resumes]);

    const handleCreateNew = async () => {
        if (resumes.length >= 3) {
            setShowLimitAlert(true);
            return;
        }

        localStorage.removeItem("resume_data");
        queryClient.invalidateQueries({ queryKey: ["resumeData"] });

        const uuid = uuidv4();
        navigate(`/resume-editor/${uuid}`);
    };

    const editResumeMutation = useMutation({
        mutationFn: async (data) => {
            var url = `/api/v1/resume/${data.uuid}/show`;
            const response = await axios.post(url, data, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return response.data;
        },
        onSuccess: () => {
            toast.success("Saving Data Success");
            setCurrentStep(e => e + 1);
            // queryClient.invalidateQueries({ queryKey: ["resumeData"] });
        },

        onError: (err) => {
            toast.error(err?.response?.data?.data ?? "Failed to save resume");
        }
    });

    const handleDelete = (id) => {
        setResumes((prev) => prev.filter((r) => r.id !== id));
        setIsDeleting(null);
    };

    const handleEdit = (id) => {

        navigate(`/resume-editor/${id}`);
    };

    const handleDownload = (id) => {
        // In production: call API to generate PDF; here we simulate by opening editor or showing alert
        alert(
            "Trigger PDF generation for " +
            id +
            " (implement server-side PDF export)."
        );
    };

    const fetchData = useCallback(async () => {
        const response = await axios.get(`/api/v1/resume/get-resume`);
        return response.data;
    }, []);

    const { data: resumeData, isPending, isLoading, isError, refetch } = useQuery({
        queryKey: ["data-resume"],
        queryFn: fetchData,
        staleTime: 1000 * 30, // 30 seconds
        retry: 2,
        refetchOnWindowFocus: false,
    });

    return (
        <div className="min-h-screen bg-[#FAFBFD] py-10 px-4">
            <div className="max-w-6xl mx-auto">
                <header className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-semibold text-slate-800">
                        ATS CV Builder
                    </h1>
                </header>

                {/* Template Section */}
                <section className="mb-10">
                    <h2 className="text-lg font-semibold mb-4">
                        Choose a template or create your own
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* New Resume Card */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleCreateNew}
                            className="flex flex-col items-center justify-center gap-3 p-6 rounded-lg border-2 border-dashed border-slate-200 bg-white"
                        >
                            <div className="text-reka-primary">
                                <PlusCircle size={36} />
                            </div>
                            <div className="text-sm text-slate-600 font-medium">
                                New Resume
                            </div>
                            <div className="text-xs text-slate-400">
                                Create using the default template
                            </div>
                        </motion.button>

                        {/* Template Card (single template) */}
                        {/* <TemplateCard template={sampleTemplate} /> */}

                        {/* Placeholder for future templates */}
                        <div className="p-6 rounded-lg bg-white border border-slate-100 flex flex-col justify-center items-center">
                            <div className="text-sm text-slate-400">
                                More templates coming soon
                            </div>
                        </div>
                    </div>
                </section>

                {/* My Resumes Section */}
                <section className="mb-8">
                    <h3 className="text-lg font-semibold mb-4">My Resumes</h3>

                    {showLimitAlert && (
                        <div className="mb-4 p-4 rounded-md bg-rose-50 border border-rose-200 text-rose-700">
                            You have reached the limit of{" "}
                            <strong>3 resumes</strong>. Delete an existing
                            resume to create a new one.
                        </div>
                    )}

                    {!isLoading && resumeData?.data?.length === 0 ? (
                        <div className="rounded-lg p-8 bg-white shadow-sm border border-slate-100 text-slate-600">
                            You don’t have any resumes yet. Click{" "}
                            <strong>New Resume</strong> to create your first CV.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {resumeData?.data?.map((r) => (
                                <ResumeCard
                                    key={r.id}
                                    resume={r}
                                    onEdit={() => handleEdit(r.id)}
                                    onDownload={() => handleDownload(r.id)}
                                    onDelete={() => setIsDeleting(r.id)}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <DeleteModal
                open={!!isDeleting}
                title="Delete resume?"
                description="This action will permanently delete the resume from your account."
                onCancel={() => setIsDeleting(null)}
                onConfirm={() => handleDelete(isDeleting)}
            />
        </div>
    );
};

export default ResumeBuilder;
