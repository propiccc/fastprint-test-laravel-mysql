import React, { useState } from "react";
import Stepper from "../Components/ResumeComponents/Stepper";
import PersonalInfoForm from "../Components/ResumeComponents/PersonalInfoForm";
import ProfessionalForm from "../Components/ResumeComponents/ProfessionalForm";
import EducationForm from "../Components/ResumeComponents/EducationForm";
import SkillsForm from "../Components/ResumeComponents/SkillsForm";
import OrganizationForm from "../Components/ResumeComponents/OrganizationForm";
import ReviewForm from "../Components/ResumeComponents/ReviewForm";
import ResumePreviewLayout from "../Components/ResumePreview/ResumePreviewLayout";
import { data, useParams } from "react-router-dom";
import { useResume } from "../../../Hooks/useResume";
import { useMutation } from "@tanstack/react-query";
import axios from "../../../Utils/ApiAxios";
import toast from "react-hot-toast";

const PersonalInfoStep = () => {
    return <PersonalInfoForm />;
};

const ProfessionalStep = () => {
    return <ProfessionalForm />;
};

const EducationStep = () => {
    return <EducationForm />;
};

const SkillsStep = () => {
    return <SkillsForm />;
};
const OrganizationStep = () => {
    return <OrganizationForm />;
};

const ReviewStep = () => {
    return <ReviewForm />;
};

const ResumePreview = () => {
    return <ResumePreviewLayout />;
};



const ResumeEditor = () => {
    const [currentStep, setCurrentStep] = useState(0);
    // const { saveResumeMutation } = useResume();
    const { uuid } = useParams();

    const saveResumeMutation = useMutation({
        mutationFn: async (data) => {
            var url = `/api/v1/resume/${data.uuid}/save`;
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

    const steps = [
        { number: 1, label: "Informasi Pribadi" },
        { number: 2, label: "Pengalaman" },
        { number: 3, label: "Pendidikan" },
        { number: 4, label: "Organisasi" },
        { number: 5, label: "Keterampilan" },
        { number: 6, label: "Review" },
    ];

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return <PersonalInfoStep />;
            case 1:
                return <ProfessionalStep />;
            case 2:
                return <EducationStep />;
            case 3:
                return <OrganizationStep />;
            case 4:
                return <SkillsStep />;
            case 5:
                return <ReviewStep />;
            default:
                return <PersonalInfoStep />;
        }
    };

    const handleSaveResume = () => {
        const StorageData = localStorage.getItem("resume_data");
        const DtResume = JSON.parse(StorageData);
        saveResumeMutation.mutate({ ...DtResume, uuid });
    };

    return (
        <div className="min-h-screen bg-grey-50 p-4">
            <div className=" max-w-[110rem] mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold mb-2">Resume Builder</h1>
                    <p className="text-base-content/60">
                        Buat resume profesional dalam 5 langkah mudah
                    </p>
                </div>

                <Stepper
                    steps={steps}
                    currentStep={currentStep}
                    onStepClick={(step) => setCurrentStep(step)}
                />

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    <div className="lg:col-span-3">
                        <div className="card bg-base-100 shadow-xl p-6 border border-base-content/10">
                            {renderStep()}

                            <div className="flex justify-between mt-8 border-t pt-6">
                                <button
                                    onClick={() =>
                                        setCurrentStep(
                                            Math.max(0, currentStep - 1)
                                        )
                                    }
                                    disabled={currentStep === 0}
                                    className="btn btn-outline"
                                >
                                    ← Sebelumnya
                                </button>
                                {currentStep != 4 ? (
                                    <button
                                        onClick={() =>
                                            setCurrentStep(
                                                Math.min(
                                                    steps.length - 1,
                                                    currentStep + 1
                                                )
                                            )
                                        }
                                        disabled={
                                            currentStep === steps.length - 1
                                        }
                                        className="btn bg-reka-primary hover:bg-reka-primary-light text-white"
                                    >
                                        Selanjutnya →
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleSaveResume()}
                                        className="btn btn-outline btn-success"
                                    >
                                        Simpan
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 border card shadow-xl border-base-content/10">
                        <ResumePreview />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeEditor;
