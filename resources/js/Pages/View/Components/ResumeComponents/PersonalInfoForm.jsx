import React, { useState, useEffect } from "react";
import { useResume } from "../../../../Hooks/useResume";
import { Camera } from "lucide-react";
import { Label } from "./ui/Label";
import { Input } from "./ui/Input";
import Textarea from "./ui/Textarea";

export const PersonalInfoForm = () => {
    const { resumeData, updatePersonal } = useResume();
    const [formData, setFormData] = useState(resumeData.personal);

    useEffect(() => {
        setFormData(resumeData.personal);
    }, [resumeData.personal]);

    const handleChange = (field, value) => {
        const updated = { ...formData, [field]: value };
        setFormData(updated);
        updatePersonal({ [field]: value });
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleChange("photoDataUrl", reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-base-content">
                    Masukkan informasi pribadi kamu
                </h2>
                <p className="text-sm text-base-content/60 mt-1">
                    Bantu recruiter mengenal kamu
                </p>
            </div>

            <div className="space-y-4">
                <div>
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Amanda Sofiah"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="phone">Nomor Handphone</Label>
                        <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                                handleChange("phone", e.target.value)
                            }
                            placeholder="081229554421"
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">Alamat Email</Label>
                        <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                                handleChange("email", e.target.value)
                            }
                            placeholder="rekaid@gmail.com"
                        />
                    </div>
                </div>

                <div>
                    <Label htmlFor="linkedin">LinkedIn Profile URL</Label>
                    <Input
                        id="linkedin"
                        type="url"
                        value={formData.linkedin}
                        onChange={(e) =>
                            handleChange("linkedin", e.target.value)
                        }
                        placeholder="https://www.linkedin.com/rekaid"
                    />
                </div>

                <div>
                    <Label htmlFor="portfolio">
                        Portfolio/Website URL (Optional)
                    </Label>
                    <Input
                        id="portfolio"
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) =>
                            handleChange("portfolio", e.target.value)
                        }
                        placeholder="https://github.com/rekaid"
                    />
                </div>

                <div>
                    <Label htmlFor="address">Alamat</Label>
                    <Input
                        id="address"
                        type="text"
                        value={formData.address}
                        onChange={(e) =>
                            handleChange("address", e.target.value)
                        }
                        placeholder=",Kota, Provinsi"
                    />
                </div>

                <div>
                    <Label htmlFor="description">Professional Summary</Label>
                    <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) =>
                            handleChange("description", e.target.value)
                        }
                        placeholder="Tuliskan ringkasan profesional kamu dengan hal-hal yang membuat kamu unik"
                        rows="6"
                    />

                    <p className="text-xs text-base-content/60 mt-1">
                        Jelaskan keahlian utama, pengalaman, dan tujuan karir
                        Anda secara singkat namun menarik
                    </p>
                </div>

                <div>
                    <Label htmlFor="photo">Foto Profil (Optional)</Label>
                    <div className="mt-2 border-2 border-dashed border-base-content/20 rounded-lg p-6 text-center hover:border-reka-primary transition-colors cursor-pointer">
                        <input
                            type="file"
                            id="photo"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                        />
                        <label
                            htmlFor="photo"
                            className="cursor-pointer flex flex-col items-center"
                        >
                            {formData.photoDataUrl ? (
                                <img
                                    src={formData.photoDataUrl}
                                    alt="Profile"
                                    className="w-24 h-24 rounded-full object-cover mb-2 ring-2 ring-reka-primary ring-offset-2"
                                />
                            ) : (
                                <Camera className="w-12 h-12 text-base-content/40 mb-2" />
                            )}
                            <p className="text-sm text-reka-primary font-medium">
                                Tarik atau unggah foto Anda ke sini.
                            </p>
                            <p className="text-xs text-base-content/60 mt-1">
                                Dimensi: 240x240 px; Format: .jpg, .jpeg, .png;
                                Max Size: 2MB
                            </p>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoForm;
