import { useEffect, useRef } from "react";
import { useResume } from "../../../../Hooks/useResume";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ExportPDF from "./ExportPDF";

const AutoDownloadTest = () => {
  const { resumeData } = useResume();
  const downloadRef = useRef();

  useEffect(() => {
    if (!resumeData) return;
    const timeout = setTimeout(() => {
      if (downloadRef.current) {
        downloadRef.current.click(); // auto download
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [resumeData]);

  return (
    <div className="flex items-center justify-center h-screen">
      <PDFDownloadLink
        document={<ExportPDF resumeData={resumeData} />}
        fileName={`${resumeData?.personal?.name || "resume"}.pdf`}
      >
        {({ loading, url }) => (
          <a
            ref={downloadRef}
            href={url || "#"}
            className="btn hidden"
            download
          >
            Download PDF
          </a>
        )}
      </PDFDownloadLink>

      <div className="text-lg text-center opacity-70">
        📄 Generating your resume...
        <br />
        <span className="text-sm">Please wait a moment</span>
      </div>
    </div>
  );
};

export default AutoDownloadTest;
