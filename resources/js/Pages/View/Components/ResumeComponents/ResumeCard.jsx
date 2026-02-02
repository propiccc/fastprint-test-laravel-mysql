import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, Edit, Download, Trash2 } from "lucide-react";
import { Card, CardContent } from "./ui"; // pastikan CardContent ada di export

const ResumeCard = ({ resume, onEdit, onDownload, onDelete }) => {
  const updatedAt = new Date(resume.updated_at || resume.created_at).toLocaleDateString();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isMenuOpen]);

  return (
    <Card className="relative flex flex-col h-full bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          {/* Title & Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-lg mb-1.5 truncate">
              {resume.title}
            </h3>
            <div className="text-sm text-gray-500 flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Last updated: {updatedAt}</span>
            </div>
          </div>

          {/* Dropdown Menu Trigger */}
          <div className="relative flex-shrink-0 items-end" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1.5 rounded-lg hover:bg-reka-primary text-gray-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#3A7ED6]/30"
              aria-label="Options"
              aria-expanded={isMenuOpen}
            >
              <MoreVertical size={18} />
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                <button
                  onClick={() => {
                    onEdit?.();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-[#7DE6FF]/10 flex items-center gap-3 rounded-t-lg transition-colors"
                >
                  <Edit size={16} className="text-[#3173C8]" aria-hidden="true" />
                  <span>Edit Resume</span>
                </button>

                <button
                  onClick={() => {
                    onDownload?.();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-[#7DE6FF]/10 flex items-center gap-3 transition-colors"
                >
                  <Download size={16} className="text-[#3173C8]" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>

                <div className="border-t border-gray-100 my-1"></div>

                <button
                  onClick={() => {
                    onDelete?.();
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 rounded-b-lg transition-colors"
                >
                  <Trash2 size={16} aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeCard;
