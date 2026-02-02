import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "../../../Utils/ApiAxios";
import { motion } from "framer-motion";

export default function DetailVideoRecordMentoring() {

  const { uuid } = useParams();

  const fetchDetail = async () => {
    const res = await axios.get(
      `/api/v1/landing/video-record-mentoring/${uuid}`
    );
    return res.data.data;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["video-record-mentoring-detail", uuid],
    queryFn: fetchDetail,
    enabled: !!uuid,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Video not found
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.h1
          className="text-4xl font-bold text-gray-900 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {data.title}
        </motion.h1>

        {/* Video */}
        <motion.div
          className="w-full aspect-video bg-black rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {data.video_embed_url ? (
            <iframe
            src={data.video_embed_url}
            title={data.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            />
          ) : (
            <div className="flex items-center justify-center h-full text-white">
              Video not available
            </div>
          )}
        </motion.div>

        {/* Description */}
        <motion.div
          className="bg-white p-6 rounded-2xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-xl font-semibold mb-3">
            About this session
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {data.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
