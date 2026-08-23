import { FiX } from "react-icons/fi";

export default function JobDetailsModal({ isOpen, onClose, job }) {
  if (!isOpen || !job) return null;

  const salary = job.baseSalary?.amount
    ? `INR ${job.baseSalary.amount.toLocaleString("en-IN")}`
    : "Not Disclosed";

  const deadline = job.validThrough
    ? new Date(job.validThrough).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "No deadline";

  const jobType = job.employmentType === "FULL_TIME" 
    ? "Full-Time" 
    : job.employmentType === "INTERN" 
    ? "Internship" 
    : job.employmentType === "PART_TIME"
    ? "Part-Time"
    : "Contract";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-0">
      <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={onClose}>
        <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl text-left shadow-[0_8px_30px_rgba(28,44,92,0.12)] transform transition-all flex flex-col max-h-[90vh] my-8">
        
        {/* Sticky Header */}
        <div className="px-6 pt-6 pb-4 sm:px-8 sm:pt-8 sm:pb-4 shrink-0 border-b border-slate-100">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              {job.logo?.url ? (
                <img src={job.logo.url} alt="Logo" className="h-16 w-16 rounded-md border border-slate-200 object-contain p-2" />
              ) : (
                <div className="grid h-16 w-16 place-items-center rounded-md border border-slate-200 bg-slate-50 text-2xl font-bold text-slate-600">
                  {(job.company?.name || "C").charAt(0)}
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold text-slate-900">{job.title || "Untitled Role"}</h3>
                <p className="text-base font-medium text-slate-600">{job.company?.name || "Unknown Company"}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-500 transition-colors shrink-0 p-1">
              <FiX className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 custom-scrollbar">
          <div className="px-6 py-4 sm:px-8 sm:py-6">
            <div className="grid grid-cols-2 gap-4 pb-5 mb-5 border-b border-slate-100 sm:grid-cols-4">
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Job Type</p>
                <p className="text-sm font-medium text-slate-800">{jobType}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Salary</p>
                <p className="text-sm font-medium text-slate-800">{salary}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Location</p>
                <p className="text-sm font-medium text-slate-800">{job.location || "Pan India"}</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Deadline</p>
                <p className="text-sm font-medium text-slate-800">{deadline}</p>
              </div>
              {job.category && (
                <div className="col-span-2 sm:col-span-4 mt-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Category</p>
                  <p className="text-sm font-medium text-slate-800">{job.category}</p>
                </div>
              )}
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3">Job Description</h4>
              <div className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed bg-[#f8f9fc] rounded-2xl p-6">
                {job.description || "No description provided."}
              </div>
            </div>
          </div>
        </div>
        
        {/* Sticky Footer */}
        <div className="bg-white px-6 py-4 sm:px-8 sm:py-6 sm:flex sm:flex-row-reverse rounded-b-3xl shrink-0 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="w-full inline-flex justify-center rounded-full bg-slate-100 px-6 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-200 sm:w-auto transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
