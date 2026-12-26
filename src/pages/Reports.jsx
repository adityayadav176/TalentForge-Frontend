import { ArrowRight } from 'lucide-react'
import React, { useEffect } from 'react'
import { useInterviewReport } from '../Hooks/hook';
import { useNavigate } from 'react-router';

function Reports() {
    const navigate = useNavigate();
    const handleClick = (id) => {
        navigate(`/report/${id}`)
    }
    const {getAllInterviewReports, Reports} = useInterviewReport();
    useEffect(() => {
        getAllInterviewReports();
    }, []);

  return (
    <main className='min-h-screen bg-[#111113] text-[#FAFAFA] w-full p-3'>
        <div className='flex flex-col items-center justify-center min-h-screen'>
            <h1 className='text-5xl font-serif font-bold'>Generated Reports</h1>
            <span className='text[#A1A1AA] mt-2 text-sm'>Select and report title below to open its full interview preparation</span>

                {Reports?.length > 0 ? ( Reports.map((report) => (
                    <button
  key={report._id}
  onClick={() => handleClick(report._id)}
  type="button"
  className="w-full max-w-2xl min-h-[110px] flex items-center cursor-pointer justify-between gap-4 p-5 bg-[#18181B] hover:bg-[#202024] border border-[#27272A] rounded-2xl transition-colors mt-4"
>
  <div className="flex flex-col items-start gap-3 min-w-0">
    <h2 className="text-lg sm:text-xl font-bold font-serif text-left break-words">
      {report.title}
    </h2>

    <div className="flex flex-wrap items-center gap-3">
      <span className="px-3 py-1 text-green-400 bg-green-900/30 rounded-full text-xs font-medium">
        {report.matchScore}% Match
      </span>

      <span className="text-xs text-[#A1A1AA]">
        Generated {new Date(report.createdAt).toLocaleDateString("en-IN")}
      </span>
    </div>
  </div>

  <ArrowRight size={22} className="shrink-0 text-gray-400" />
</button>
                ))) : (<p className="text-gray-400 mt-5">No reports generated yet.</p>)}
        </div>
    </main>
  )
}

export default Reports
