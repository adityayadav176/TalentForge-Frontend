import { ArrowRight, ArrowUpRight, ArrowUpRightIcon, Brain, FileText } from 'lucide-react'
import React from 'react'
import { Navigate, NavLink, useNavigate } from 'react-router'

function Home() {
  const navigate = useNavigate();
  return (
    <main className='bg-[#0E0E10] flex items-center justify-center text-[#F5F2EB] min-h-screen'>
        <div className='items-center w-full justify-center flex flex-col border-white max-w-5xl mx-auto px-4 p-5 min-h-screen'>
            <div className='flex gap-2 text-[#F5A000] bg-[#30230D] w-fit px-2 py-1 rounded-2xl border border-[#604516] items-center'>
              <Brain size={15}/>
              <span>Tailored Interview Strategy</span>
            </div>
              <div className='flex flex-col items-center mt-8 text-4xl font-serif font-bold'>
                <h1>Walk into every interview with</h1>
                <h1>a bespoke preparation plan.</h1>
              </div>
              <div className='text-sm text-[#A3A3A3] items-center flex flex-col mt-4'>
                  <span className=''>Bring your target job description your resume, and a quick self-description.</span>
                  <span>Atelier Prep turns them into a calm. day-by-day roadmap built for your role.</span>
              </div>
  
            <div className='flex gap-4 mt-6'>
                <button type="button" onClick={() => navigate("/interviewReportInput")} className='md:p-2 h-12 flex items-center justify-center gap-1 cursor-pointer hover:bg-[#c67f06] text-[#242426] bg-[#F69E0A] rounded-full'>
                  <span className='text-xm font-bold'>Create My interview Plan</span> 
                  <ArrowRight className="shrink-0" size={20}/>
                </button>
                <div className='p-2 flex h-12 items-center justify-center gap-1 cursor-pointer  border border-[#29292B] rounded-full'>
                  <FileText size={20} className='shrink-0'/>
                  <span className='text-sm font-medium'>Upload Resume First</span>
                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
                  <div className='bg-[#222224] h-[] w-fit md:w-[20vw] p-4 rounded-2xl'>
                  <div className='flex justify-between'>
                    <span className='rounded-full h-7 md:w-12 w-7 bg-[#30230D] text-[#F69E0A] flex items-center justify-center'>1</span>
                    <ArrowUpRightIcon size={20} className='text-xs'/>
                  </div>
                  <h1 className='bg-bold mt-3 text-xl font-serif'>Target Job Description</h1>
                  <span className='text-sm text-[#A3A3A3]'>Paste the role posting to surface leadership themes and core evaluation criteria.</span>
                  <p className='text-sm mt-2 text-[#F5A000]'>Open JD input</p>
                </div>
                <div className='bg-[#222224] h-[] w-fit md:w-[20vw] p-4 rounded-2xl'>
                  <div className='flex justify-between'>
                    <span className='rounded-full h-7 md:w-12 w-7 bg-[#30230D] text-[#F69E0A] flex items-center justify-center'>1</span>
                    <ArrowUpRightIcon size={20} className='text-xs'/>
                  </div>
                  <h1 className='bg-bold mt-3 text-xl font-serif'>Upload Your Resume</h1>
                  <span className='text-sm text-[#A3A3A3]'>Attach your PDF or DOCX so your past wins map directly to likely panel questions.</span>
                  <p className='text-sm mt-2 text-[#F5A000]'>Upload resume</p>
                </div>
                <div className='bg-[#222224] h-[] w-fit md:w-[20vw] p-4 rounded-2xl'>
                  <div className='flex justify-between'>
                    <span className='rounded-full h-7 md:w-12 w-7 bg-[#30230D] text-[#F69E0A] flex items-center justify-center'>1</span>
                    <ArrowUpRightIcon size={20} className='text-xs'/>
                  </div>
                  <h1 className='bg-bold mt-3 text-xl font-serif'>Self Description</h1>
                  <span className='text-sm text-[#A3A3A3]'>Share your timeline and focus areas to personalize your daily coaching plan.</span>
                  <p className='text-sm mt-2 text-[#F5A000]'>Add self description</p>
                </div>
                
            </div>
        </div>
    </main>
  )
}

export default Home
