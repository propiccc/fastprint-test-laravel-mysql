import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Zustand Resume Store with localStorage persistence
 * Manages all resume data across the CV Builder wizard
 */
export const useResumeStore = create(
  persist(
    (set, get) => ({
      // State
      resumeData: {
        personal: {
          name: '',
          email: '',
          phone: '',
          address: '',
          linkedin: '',
          portfolio: '',
          photoDataUrl: ''
        },
        experience: [],
        education: [],
        skills: []
      },
      currentStep: 1,

      // Personal Info Actions
      setPersonalInfo: (data) =>
        set((state) => ({
          resumeData: { ...state.resumeData, personal: { ...state.resumeData.personal, ...data } }
        })),

      // Experience Actions
      addExperience: (exp) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: [{ id: `exp-${Date.now()}`, ...exp }, ...state.resumeData.experience]
          }
        })),

      updateExperience: (id, exp) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((e) => (e.id === id ? { ...e, ...exp } : e))
          }
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter((e) => e.id !== id)
          }
        })),

      // Education Actions
      addEducation: (edu) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [{ id: `edu-${Date.now()}`, ...edu }, ...state.resumeData.education]
          }
        })),

      updateEducation: (id, edu) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((e) => (e.id === id ? { ...e, ...edu } : e))
          }
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((e) => e.id !== id)
          }
        })),

      // Skills Actions
      setSkills: (skills) =>
        set((state) => ({
          resumeData: { ...state.resumeData, skills }
        })),

      addSkill: (skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: [{ id: `skill-${Date.now()}`, ...skill }, ...state.resumeData.skills]
          }
        })),

      updateSkill: (id, skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((s) => (s.id === id ? { ...s, ...skill } : s))
          }
        })),

      removeSkill: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.filter((s) => s.id !== id)
          }
        })),

      // Step Navigation
      setCurrentStep: (step) => set({ currentStep: step }),

      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, 5)
        })),

      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 1)
        })),

      // Reset
      resetResume: () =>
        set({
          resumeData: {
            personal: {
              name: '',
              email: '',
              phone: '',
              address: '',
              linkedin: '',
              portfolio: '',
              photoDataUrl: ''
            },
            experience: [],
            education: [],
            skills: []
          },
          currentStep: 1
        }),

      // Export data
      getResumeData: () => get().resumeData
    }),
    {
      name: 'resume-builder-storage',
      partialize: (state) => ({ resumeData: state.resumeData })
    }
  )
)
