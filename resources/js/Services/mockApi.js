/**
 * Mock API Services for Resume Builder
 * Frontend-only implementations with localStorage persistence
 */

const STORAGE_KEY = 'reka_cv_resumes_v1'
const MAX_RESUMES = 3

/**
 * Save resume locally to localStorage
 */
export const saveResumeLocally = (resumeId, resumeData) => {
  try {
    const resumes = loadResumes() || []
    const existingIndex = resumes.findIndex((r) => r.id === resumeId)

    const resumeToSave = {
      id: resumeId,
      data: resumeData,
      updated_at: new Date().toISOString()
    }

    if (existingIndex >= 0) {
      resumes[existingIndex] = resumeToSave
    } else {
      if (resumes.length >= MAX_RESUMES) {
        return {
          success: false,
          error: `Maximum ${MAX_RESUMES} resumes allowed. Delete one first.`
        }
      }
      resumes.push(resumeToSave)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes))
    return { success: true, message: 'Resume saved successfully' }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

/**
 * Load all resumes from localStorage
 */
export const loadResumes = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (error) {
    console.error('Error loading resumes:', error)
    return []
  }
}

/**
 * Load single resume by ID
 */
export const loadResumeById = (resumeId) => {
  const resumes = loadResumes()
  return resumes.find((r) => r.id === resumeId) || null
}

/**
 * Delete resume locally
 */
export const deleteResume = (resumeId) => {
  try {
    const resumes = loadResumes()
    const filtered = resumes.filter((r) => r.id !== resumeId)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return { success: true, message: 'Resume deleted' }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

/**
 * Export resume as JSON file
 */
export const exportJSON = (resumeData, filename = 'resume.json') => {
  try {
    const dataStr = JSON.stringify(resumeData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

/**
 * Upload photo - convert file to dataURL (frontend only, no server upload)
 */
export const uploadPhoto = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'))
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      reject(new Error('File size must be less than 2MB'))
      return
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/jpg']
    if (!validTypes.includes(file.type)) {
      reject(new Error('Only JPG, JPEG, PNG formats allowed'))
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      resolve(e.target.result) // dataURL
    }
    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }
    reader.readAsDataURL(file)
  })
}

/**
 * Print resume (opens print dialog)
 */
export const printResume = () => {
  window.print()
}
