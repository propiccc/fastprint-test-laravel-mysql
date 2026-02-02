import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { generateStyledResumePDF } from "../Utils/pdfExport";
import toast from "react-hot-toast";
import axios from "../Utils/ApiAxios";

const STORAGE_KEY = "resume_data";

// Default template
const getDefaultResumeData = () => ({
    personal: {
        name: "",
        email: "",
        phone: "",
        address: "",
        linkedin: "",
        portfolio: "",
        description: "",
        photoDataUrl: "",
    },
    experience: [],
    education: [],
    organization: [],
    skills: [],
});

const fetchResumeData = async () => {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
        const parsed = JSON.parse(data);
        // Ensure organization field exists for backward compatibility
        return {
            ...getDefaultResumeData(),
            ...parsed,
            organization: parsed.organization || [],
        };
    }
    return getDefaultResumeData();
};

const saveResumeData = async (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
};

const exportToPDF = async (resumeData) => {
    return {
        status: "success",
        data: resumeData,
    };
};

export const useResume = () => {
    const queryClient = useQueryClient();

    const {
        data: resumeData = getDefaultResumeData(),
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ["resumeData"],
        queryFn: fetchResumeData,
        staleTime: Infinity,
        gcTime: Infinity,
    });



    const updateResumeMutation = useMutation({
        mutationFn: (updatedData) => saveResumeData(updatedData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["resumeData"] });
        },
    });

    // Helper functions
    const updatePersonal = (personalData) => {
        const updated = {
            ...resumeData,
            personal: { ...resumeData.personal, ...personalData },
        };
        updateResumeMutation.mutate(updated);
    };

    const addExperience = (experience) => {
        const newExperience = {
            ...experience,
            id: Date.now().toString(),
        };
        const updated = {
            ...resumeData,
            experience: [...resumeData.experience, newExperience],
        };
        updateResumeMutation.mutate(updated);
    };

    const updateExperience = (id, updatedExp) => {
        const updated = {
            ...resumeData,
            experience: resumeData.experience.map((exp) =>
                exp.id === id ? { ...exp, ...updatedExp } : exp
            ),
        };
        updateResumeMutation.mutate(updated);
    };

    const removeExperience = (id) => {
        const updated = {
            ...resumeData,
            experience: resumeData.experience.filter((exp) => exp.id !== id),
        };
        updateResumeMutation.mutate(updated);
    };

    const addEducation = (education) => {
        const newEducation = {
            ...education,
            id: Date.now().toString(),
        };
        const updated = {
            ...resumeData,
            education: [...resumeData.education, newEducation],
        };
        updateResumeMutation.mutate(updated);
    };

    const updateEducation = (id, updatedEdu) => {
        const updated = {
            ...resumeData,
            education: resumeData.education.map((edu) =>
                edu.id === id ? { ...edu, ...updatedEdu } : edu
            ),
        };
        updateResumeMutation.mutate(updated);
    };

    const removeEducation = (id) => {
        const updated = {
            ...resumeData,
            education: resumeData.education.filter((edu) => edu.id !== id),
        };
        updateResumeMutation.mutate(updated);
    };

    const addOrganization = (organization) => {
        const newOrganization = {
            ...organization,
            id: Date.now().toString(),
        };
        const currentOrgs = resumeData?.organization || [];
        const updated = {
            ...resumeData,
            organization: [...currentOrgs, newOrganization],
        };
        updateResumeMutation.mutate(updated);
    };

    const updateOrganization = (id, updatedOrg) => {
        const currentOrgs = resumeData?.organization || [];
        const updated = {
            ...resumeData,
            organization: currentOrgs.map((org) =>
                org.id === id ? { ...org, ...updatedOrg } : org
            ),
        };
        updateResumeMutation.mutate(updated);
    };

    const removeOrganization = (id) => {
        const currentOrgs = resumeData?.organization || [];
        const updated = {
            ...resumeData,
            organization: currentOrgs.filter((org) => org.id !== id),
        };
        updateResumeMutation.mutate(updated);
    };

    const addSkill = (skill) => {
        const newSkill = {
            ...skill,
            id: Date.now().toString(),
        };
        const updated = {
            ...resumeData,
            skills: [...resumeData.skills, newSkill],
        };
        updateResumeMutation.mutate(updated);
    };

    const updateSkill = (id, updatedSkill) => {
        const updated = {
            ...resumeData,
            skills: resumeData.skills.map((skill) =>
                skill.id === id ? { ...skill, ...updatedSkill } : skill
            ),
        };
        updateResumeMutation.mutate(updated);
    };

    const removeSkill = (id) => {
        const updated = {
            ...resumeData,
            skills: resumeData.skills.filter((skill) => skill.id !== id),
        };
        updateResumeMutation.mutate(updated);
    };

    const resetResume = () => {
        const updated = getDefaultResumeData();
        updateResumeMutation.mutate(updated);
    };

    const handleExportPDF = async () => {
        try {
            const fileName = `resume-${resumeData.personal.name || "export"}-${
                new Date().toISOString().split("T")[0]
            }.pdf`;
            const result = await generateStyledResumePDF(resumeData, fileName);
            return result;
        } catch (error) {
            console.error("Error exporting PDF:", error);
            return { success: false, message: error.message };
        }
    };

    return {
        resumeData,
        isLoading,
        isSaving: updateResumeMutation.isPending,
        updatePersonal,
        addExperience,
        updateExperience,
        removeExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addOrganization,
        updateOrganization,
        removeOrganization,
        addSkill,
        updateSkill,
        removeSkill,
        resetResume,
        handleExportPDF,
        refetch,
    };
};
