import React, { useState } from 'react';
// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// // ===========================
// // ZUSTAND STORE
// // ===========================
// const useResumeStore = create(
//   persist(
//     (set) => ({
//       resumeData: {
//         personal: {
//           name: '',
//           email: '',
//           phone: '',
//           address: '',
//           linkedin: '',
//           portfolio: '',
//           photo: null
//         },
//         experience: [],
//         education: [],
//         skills: []
//       },
//       currentStep: 1,
//       setPersonalInfo: (data) =>
//         set((state) => ({
//           resumeData: { ...state.resumeData, personal: { ...state.resumeData.personal, ...data } }
//         })),
//       addExperience: (exp) =>
//         set((state) => ({
//           resumeData: { ...state.resumeData, experience: [...state.resumeData.experience, exp] }
//         })),
//       updateExperience: (index, exp) =>
//         set((state) => ({
//           resumeData: {
//             ...state.resumeData,
//             experience: state.resumeData.experience.map((e, i) => (i === index ? exp : e))
//           }
//         })),
//       removeExperience: (index) =>
//         set((state) => ({
//           resumeData: {
//             ...state.resumeData,
//             experience: state.resumeData.experience.filter((_, i) => i !== index)
//           }
//         })),
//       addEducation: (edu) =>
//         set((state) => ({
//           resumeData: { ...state.resumeData, education: [...state.resumeData.education, edu] }
//         })),
//       updateEducation: (index, edu) =>
//         set((state) => ({
//           resumeData: {
//             ...state.resumeData,
//             education: state.resumeData.education.map((e, i) => (i === index ? edu : e))
//           }
//         })),
//       removeEducation: (index) =>
//         set((state) => ({
//           resumeData: {
//             ...state.resumeData,
//             education: state.resumeData.education.filter((_, i) => i !== index)
//           }
//         })),
//       setSkills: (skills) =>
//         set((state) => ({
//           resumeData: { ...state.resumeData, skills }
//         })),
//       setCurrentStep: (step) => set({ currentStep: step }),
//       resetResume: () =>
//         set({
//           resumeData: {
//             personal: { name: '', email: '', phone: '', address: '', linkedin: '', portfolio: '', photo: null },
//             experience: [],
//             education: [],
//             skills: []
//           },
//           currentStep: 1
//         })
//     }),
//     { name: 'cv-builder-storage' }
//   )
// );

// ===========================
// STEP 1: PERSONAL INFO
// ===========================
const PersonalInfoStep = ({ onNext }) => {
  const { resumeData, setPersonalInfo } = useResumeStore();
  const [formData, setFormData] = useState(resumeData.personal);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Nama wajib diisi';
    if (!formData.email.trim()) newErrors.email = 'Email wajib diisi';
    if (!formData.phone.trim()) newErrors.phone = 'Nomor telepon wajib diisi';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      setPersonalInfo(formData);
      onNext();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Informasi Pribadi</h2>

      <div className="form-control">
        <label className="label"><span className="label-text">Nama Lengkap *</span></label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
          placeholder="Bintang Mmdsddssdds"
        />
        {errors.name && <span className="text-error text-sm mt-1">{errors.name}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label"><span className="label-text">Email *</span></label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input input-bordered ${errors.email ? 'input-error' : ''}`}
            placeholder="bintangmm15@gmail.com"
          />
          {errors.email && <span className="text-error text-sm mt-1">{errors.email}</span>}
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text">Nomor Telepon *</span></label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`input input-bordered ${errors.phone ? 'input-error' : ''}`}
            placeholder="081229554421"
          />
          {errors.phone && <span className="text-error text-sm mt-1">{errors.phone}</span>}
        </div>
      </div>

      <div className="form-control">
        <label className="label"><span className="label-text">Alamat (Opsional)</span></label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="textarea textarea-bordered"
          rows="2"
          placeholder="53 Ang Mo Kio Avenue 3, Singapore"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label"><span className="label-text">LinkedIn Profile (Opsional)</span></label>
          <input
            type="url"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleChange}
            className="input input-bordered"
            placeholder="https://www.linkedin.com/company/kinobiasia"
          />
        </div>

        <div className="form-control">
          <label className="label"><span className="label-text">Portfolio/Website (Opsional)</span></label>
          <input
            type="url"
            name="portfolio"
            value={formData.portfolio}
            onChange={handleChange}
            className="input input-bordered"
            placeholder="https://github.com/xxx"
          />
        </div>
      </div>

      <div className="form-control">
        <label className="label"><span className="label-text">Foto Profil (Opsional)</span></label>
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="file-input file-input-bordered"
        />
        <span className="text-sm text-gray-500 mt-1">Max 2MB, format: jpg, jpeg, png</span>
      </div>

      <div className="flex justify-end mt-6">
        <button onClick={handleNext} className="btn btn-primary">
          Selanjutnya →
        </button>
      </div>
    </div>
  );
};

// ===========================
// STEP 2: PROFESSIONAL EXPERIENCE
// ===========================
const ProfessionalStep = ({ onNext, onBack }) => {
  const { resumeData, addExperience, updateExperience, removeExperience } = useResumeStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    role: '',
    company: '',
    description: '',
    startDate: '',
    endDate: '',
    current: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleAdd = () => {
    if (formData.role && formData.company) {
      if (editIndex !== null) {
        updateExperience(editIndex, formData);
        setEditIndex(null);
      } else {
        addExperience(formData);
      }
      setFormData({ role: '', company: '', description: '', startDate: '', endDate: '', current: false });
      setIsAdding(false);
    }
  };

  const handleEdit = (index) => {
    setFormData(resumeData.experience[index]);
    setEditIndex(index);
    setIsAdding(true);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Pengalaman Profesional</h2>

      {resumeData.experience.map((exp, index) => (
        <div key={index} className="card bg-base-200 p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold">{exp.role}</h3>
              <p className="text-sm text-gray-600">{exp.company}</p>
              <p className="text-xs text-gray-500">
                {exp.startDate} - {exp.current ? 'Sekarang' : exp.endDate}
              </p>
              <p className="text-sm mt-2">{exp.description}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(index)} className="btn btn-sm btn-ghost">Edit</button>
              <button onClick={() => removeExperience(index)} className="btn btn-sm btn-error">Hapus</button>
            </div>
          </div>
        </div>
      ))}

      {!isAdding && (
        <button onClick={() => setIsAdding(true)} className="btn btn-outline w-full">
          + Tambah Pengalaman
        </button>
      )}

      {isAdding && (
        <div className="card bg-base-100 border p-4 space-y-3">
          <div className="form-control">
            <label className="label"><span className="label-text">Posisi/Jabatan *</span></label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="input input-bordered input-sm"
              placeholder="Senior Fullstack Engineer"
            />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Perusahaan *</span></label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="input input-bordered input-sm"
              placeholder="Tech Company Inc."
            />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Deskripsi</span></label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="textarea textarea-bordered textarea-sm"
              rows="3"
              placeholder="Jelaskan tanggung jawab dan pencapaian Anda..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label"><span className="label-text">Mulai</span></label>
              <input
                type="month"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="input input-bordered input-sm"
              />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Selesai</span></label>
              <input
                type="month"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                disabled={formData.current}
                className="input input-bordered input-sm"
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label cursor-pointer justify-start gap-2">
              <input
                type="checkbox"
                name="current"
                checked={formData.current}
                onChange={handleChange}
                className="checkbox checkbox-sm"
              />
              <span className="label-text">Saat ini bekerja di sini</span>
            </label>
          </div>

          <div className="flex gap-2">
            <button onClick={handleAdd} className="btn btn-primary btn-sm">
              {editIndex !== null ? 'Update' : 'Tambah'}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditIndex(null);
                setFormData({ role: '', company: '', description: '', startDate: '', endDate: '', current: false });
              }}
              className="btn btn-ghost btn-sm"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-between mt-6">
        <button onClick={onBack} className="btn btn-outline">← Kembali</button>
        <button onClick={onNext} className="btn btn-primary">Selanjutnya →</button>
      </div>
    </div>
  );
};

// ===========================
// STEP 3: EDUCATION
// ===========================
const EducationStep = ({ onNext, onBack }) => {
  const { resumeData, addEducation, updateEducation, removeEducation } = useResumeStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({ degree: '', institution: '', year: '', gpa: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (formData.degree && formData.institution) {
      if (editIndex !== null) {
        updateEducation(editIndex, formData);
        setEditIndex(null);
      } else {
        addEducation(formData);
      }
      setFormData({ degree: '', institution: '', year: '', gpa: '' });
      setIsAdding(false);
    }
  };

  const handleEdit = (index) => {
    setFormData(resumeData.education[index]);
    setEditIndex(index);
    setIsAdding(true);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Pendidikan</h2>

      {resumeData.education.map((edu, index) => (
        <div key={index} className="card bg-base-200 p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold">{edu.degree}</h3>
              <p className="text-sm text-gray-600">{edu.institution}</p>
              <p className="text-xs text-gray-500">{edu.year} {edu.gpa && `• GPA: ${edu.gpa}`}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(index)} className="btn btn-sm btn-ghost">Edit</button>
              <button onClick={() => removeEducation(index)} className="btn btn-sm btn-error">Hapus</button>
            </div>
          </div>
        </div>
      ))}

      {!isAdding && (
        <button onClick={() => setIsAdding(true)} className="btn btn-outline w-full">
          + Tambah Pendidikan
        </button>
      )}

      {isAdding && (
        <div className="card bg-base-100 border p-4 space-y-3">
          <div className="form-control">
            <label className="label"><span className="label-text">Gelar/Jurusan *</span></label>
            <input
              type="text"
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              className="input input-bordered input-sm"
              placeholder="S1 Teknik Informatika"
            />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text">Institusi *</span></label>
            <input
              type="text"
              name="institution"
              value={formData.institution}
              onChange={handleChange}
              className="input input-bordered input-sm"
              placeholder="Universitas Indonesia"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-control">
              <label className="label"><span className="label-text">Tahun</span></label>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="input input-bordered input-sm"
                placeholder="2015 - 2019"
              />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">IPK (Opsional)</span></label>
              <input
                type="text"
                name="gpa"
                value={formData.gpa}
                onChange={handleChange}
                className="input input-bordered input-sm"
                placeholder="3.75"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={handleAdd} className="btn btn-primary btn-sm">
              {editIndex !== null ? 'Update' : 'Tambah'}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditIndex(null);
                setFormData({ degree: '', institution: '', year: '', gpa: '' });
              }}
              className="btn btn-ghost btn-sm"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-between mt-6">
        <button onClick={onBack} className="btn btn-outline">← Kembali</button>
        <button onClick={onNext} className="btn btn-primary">Selanjutnya →</button>
      </div>
    </div>
  );
};

// ===========================
// STEP 4: SKILLS
// ===========================
const SkillsStep = ({ onNext, onBack }) => {
  const { resumeData, setSkills } = useResumeStore();
  const [skillInput, setSkillInput] = useState('');
  const [skills, setLocalSkills] = useState(resumeData.skills);

  const handleAddSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      const newSkills = [...skills, skillInput.trim()];
      setLocalSkills(newSkills);
      setSkills(newSkills);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    const newSkills = skills.filter(s => s !== skill);
    setLocalSkills(newSkills);
    setSkills(newSkills);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Keterampilan</h2>

      <div className="form-control">
        <label className="label"><span className="label-text">Tambah Keterampilan</span></label>
        <div className="flex gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input input-bordered flex-1"
            placeholder="Contoh: React, Laravel, TailwindCSS..."
          />
          <button onClick={handleAddSkill} className="btn btn-primary">Tambah</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((skill, index) => (
          <div key={index} className="badge badge-lg badge-primary gap-2">
            {skill}
            <button onClick={() => handleRemoveSkill(skill)} className="text-lg">×</button>
          </div>
        ))}
      </div>

      {skills.length === 0 && (
        <div className="alert alert-info">
          <span>Tambahkan keterampilan Anda untuk melengkapi CV</span>
        </div>
      )}

      <div className="flex justify-between mt-6">
        <button onClick={onBack} className="btn btn-outline">← Kembali</button>
        <button onClick={onNext} className="btn btn-primary">Selanjutnya →</button>
      </div>
    </div>
  );
};

// ===========================
// STEP 5: REVIEW
// ===========================
const ReviewStep = ({ onBack, onSave }) => {
  const { resumeData } = useResumeStore();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    onSave();
    setIsSaving(false);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">Review & Simpan</h2>

      <div className="alert alert-success">
        <span>✓ CV Anda sudah lengkap! Periksa kembali sebelum menyimpan.</span>
      </div>

      <div className="card bg-base-200 p-4">
        <h3 className="font-bold text-lg mb-2">Informasi Pribadi</h3>
        <p><strong>Nama:</strong> {resumeData.personal.name}</p>
        <p><strong>Email:</strong> {resumeData.personal.email}</p>
        <p><strong>Telepon:</strong> {resumeData.personal.phone}</p>
      </div>

      <div className="card bg-base-200 p-4">
        <h3 className="font-bold text-lg mb-2">Pengalaman Kerja</h3>
        <p className="text-sm text-gray-600">{resumeData.experience.length} pengalaman tercatat</p>
      </div>

      <div className="card bg-base-200 p-4">
        <h3 className="font-bold text-lg mb-2">Pendidikan</h3>
        <p className="text-sm text-gray-600">{resumeData.education.length} riwayat pendidikan</p>
      </div>

      <div className="card bg-base-200 p-4">
        <h3 className="font-bold text-lg mb-2">Keterampilan</h3>
        <p className="text-sm text-gray-600">{resumeData.skills.length} keterampilan</p>
      </div>

      <div className="flex justify-between mt-6">
        <button onClick={onBack} className="btn btn-outline">← Kembali</button>
        <button onClick={handleSave} className={`btn btn-success ${isSaving ? 'loading' : ''}`}>
          {isSaving ? 'Menyimpan...' : '💾 Simpan & Lanjutkan'}
        </button>
      </div>
    </div>
  );
};

// ===========================
// RESUME PREVIEW
// ===========================
const ResumePreview = () => {
  const { resumeData } = useResumeStore();

  return (
    <div className="card bg-white shadow-xl p-8 sticky top-4">
      <div className="text-center mb-6">
        {resumeData.personal.photo && (
          <div className="avatar mb-4">
            <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={resumeData.personal.photo} alt="Profile" />
            </div>
          </div>
        )}
        <h1 className="text-3xl font-bold text-gray-800">{resumeData.personal.name || 'Nama Anda'}</h1>
        <p className="text-gray-600">{resumeData.personal.email}</p>
        <p className="text-gray-600">{resumeData.personal.phone}</p>
        {resumeData.personal.address && <p className="text-sm text-gray-500 mt-1">{resumeData.personal.address}</p>}
      </div>

      {resumeData.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 border-b-2 border-primary pb-2 mb-3">Pengalaman Kerja</h2>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <h3 className="font-bold text-gray-700">{exp.role}</h3>
              <p className="text-sm text-gray-600 italic">{exp.company}</p>
              <p className="text-xs text-gray-500">{exp.startDate} - {exp.current ? 'Sekarang' : exp.endDate}</p>
              <p className="text-sm text-gray-600 mt-1">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {resumeData.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 border-b-2 border-primary pb-2 mb-3">Pendidikan</h2>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-3">
              <h3 className="font-bold text-gray-700">{edu.degree}</h3>
              <p className="text-sm text-gray-600">{edu.institution}</p>
              <p className="text-xs text-gray-500">{edu.year} {edu.gpa && `• IPK: ${edu.gpa}`}</p>
            </div>
          ))}
        </div>
      )}

      {resumeData.skills.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 border-b-2 border-primary pb-2 mb-3">Keterampilan</h2>
          <div className="flex flex-wrap gap-2">
            {resumeData.skills.map((skill, i) => (
              <span key={i} className="badge badge-primary">{skill}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ===========================
// MAIN APP
// ===========================
export default function CVBuilder() {
  const { currentStep, setCurrentStep } = useResumeStore();

  const steps = [
    { number: 1, label: 'Informasi Pribadi' },
    { number: 2, label: 'Pengalaman' },
    { number: 3, label: 'Pendidikan' },
    { number: 4, label: 'Keterampilan' },
    { number: 5, label: 'Review' }
  ];

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfoStep onNext={() => setCurrentStep(2)} />;
      case 2:
        return <ProfessionalStep onNext={() => setCurrentStep(3)} onBack={() => setCurrentStep(1)} />;
      case 3:
        return <EducationStep onNext={() => setCurrentStep(4)} onBack={() => setCurrentStep(2)} />;
      case 4:
        return <SkillsStep onNext={() => setCurrentStep(5)} onBack={() => setCurrentStep(3)} />;
      case 5:
        return <ReviewStep onBack={() => setCurrentStep(4)} onSave={() => alert('CV berhasil disimpan!')} />;
      default:
        return <PersonalInfoStep onNext={() => setCurrentStep(2)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">CV Builder Pro</h1>
          <p className="text-gray-600">Buat CV profesional dalam 5 langkah mudah</p>
        </div>

        {/* Stepper */}
        <div className="mb-8">
          <ul className="steps steps-horizontal w-full">
            {steps.map((step) => (
              <li key={step.number} className={`step ${currentStep >= step.number ? 'step-primary' : ''}`}>
                {step.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Area */}
          <div className="card bg-base-100 shadow-xl p-6">
            {renderStep()}
          </div>

          {/* Preview Area */}
          <div className="hidden lg:block">
            <ResumePreview />
          </div>
        </div>
      </div>
    </div>
  );
}
