import React, { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";


import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import axios from "../../../Utils/ApiAxios";
import Badge from "../Components/Badge";

const JobDetailPage = () => {

  const { uuid } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const fetchJob = async (uuid) => {
    if(!uuid) throw new Error("Job ID is required");
    try {
        const response = await axios.get(`/api/v1/landing/job-listings/${uuid}`);
        return response.data.data;
    } catch (error) {
        if (error.response?.status === 404) {
            throw new Error("Job not found");
        }
        console.error("Error fetching job details:", error);
        throw error;
    }
  };


  const {data: job, isLoading, isError, error} = useQuery({
    queryKey: ['jobDetail', uuid],
    queryFn: () => fetchJob(uuid),
    enabled: !!uuid,
    staleTime: 5 * 60 * 1000,
    retry:1
  });

  const normalizedJob = useMemo(()=>{
    if(!job) return null;
    return {
      id: job.id,
      uuid: job.uuid,
      title: job.title,
      company: job.company_name,
      address: job.address,
      category: job.category,
      image: job.image_path,
      logo: job.logo_path,
      deadline: job.deadline,
      description: job.description || "",
      requirements: typeof job.requirements === "string"
        ? job.requirements.split("\n").filter(Boolean)
        : Array.isArray(job.requirements)
          ? job.requirements
          : [],
      applyUrl: job.link || "#",
    };
  }, [job]);

return (
    <div className="min-h-screen bg-[#F9F8F5] pt-10 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/job-listing")}
          className="text-gray-700 hover:text-black transition flex items-center gap-1 mb-6"
        >
          <span className="text-lg">←</span> Back to listings
        </button>

        {/* Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200"
        >
          {/* Loading */}
          {isLoading && (
            <div className="animate-pulse space-y-4">
              <div className="h-64 bg-gray-200 rounded-lg" />
              <div className="h-6 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded" />
                <div className="h-3 bg-gray-200 rounded" />
                <div className="h-3 bg-gray-200 rounded w-5/6" />
              </div>
              <div className="h-8 bg-gray-200 rounded w-32 mt-6" />
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="text-center py-10 text-red-600">
              {error?.message || "Failed to load job details."}
            </div>
          )}

          {/* Not Found */}
          {!isLoading && !isError && !normalizedJob && (
            <div className="text-center py-10 text-gray-600">
              Job not found.
            </div>
          )}

          {/* Success */}
          {!isLoading && !isError && normalizedJob && (
            <>
              {/* Job Image */}
              <div className="w-full h-64 overflow-hidden rounded-xl shadow-sm mb-6">
                <img
                  src={normalizedJob.image || "/placeholder-job.jpg"}
                  alt={normalizedJob.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/placeholder-job.jpg";
                  }}
                />
              </div>

              {/* Company + Title */}
              <div className="flex items-center gap-3 mb-3">
                {normalizedJob.logo && (
                  <img
                    src={normalizedJob.logo}
                    alt={normalizedJob.company}
                    className="w-8 h-8 object-contain rounded-sm"
                  />
                )}
                <div className="text-sm text-gray-600">{normalizedJob.company}</div>
              </div>

              <h1 className="text-3xl font-bold tracking-tight">
                {normalizedJob.title}
              </h1>

              {/* Type & Deadline */}
              <div className="flex items-center gap-4 mt-3">
                <Badge type={normalizedJob.category} />
                <span className="text-gray-600 text-sm">
                  Deadline:{" "}
                  {normalizedJob.deadline
                    ? new Date(normalizedJob.deadline).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "—"}
                </span>
              </div>

              {/* Description */}
              <p className="mt-6 leading-relaxed text-gray-700 text-[15px] whitespace-pre-line">
                {normalizedJob.description}
              </p>

              {/* Requirements */}
              {normalizedJob.requirements.length > 0 && (
                <>
                  <h2 className="text-xl font-semibold mt-10 mb-2">Requirements</h2>
                  <ul className="list-disc ml-6 space-y-1 text-gray-700 text-[15px]">
                    {normalizedJob.requirements.map((req, idx) => (
                      <li key={idx}>{req.trim()}</li>
                    ))}
                  </ul>
                </>
              )}

              {/* Apply Button */}
              <a
                href={normalizedJob.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block bg-reka-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-reka-primary-light transition"
              >
                Apply Now
              </a>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};


export default JobDetailPage;
