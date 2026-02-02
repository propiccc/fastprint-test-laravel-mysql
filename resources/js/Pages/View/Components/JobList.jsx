import JobCard from "./JobCard";

const JobList = ({ jobs, onView }) => {
  if (jobs.length === 0) {
    return (
      <div className="text-center text-gray-500 py-20">
        No jobs match your filter 😴
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onView={() => onView(job.id)} />
      ))}
    </div>
  );
};

export default JobList;
