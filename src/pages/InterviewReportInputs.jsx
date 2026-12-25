import { ArrowRight, Brain, File, FileText, FileTextSparklesIcon, LucideStars } from 'lucide-react'
import React from 'react'

function InterviewReportInputs() {
  return (
    <main className='flex text-[#F5F2EB] items-center justify-center font-serif bg-[#0E0E10]'>
      <section className='items-center border-white w-2xl p-5 bg-[#18181A] m-5 rounded-2xl min-h-screen'>
        <div className='flex justify-between'>
          <div className='flex gap-2 items-center justify-center'>
            <div className='bg-[#30230D] p-2 text-[#F5A000] flex items-center justify-center h-8 w-8 rounded-full'>
                <Brain size={25}/>
            </div>
            <h1 className='text-xl font-medium'>TalentForge</h1>
            </div>
          <div className='flex items-center gap-2 border-slate-800 border h-7 rounded-full px-2 py-2'>
            <LucideStars size={16} className='text-[#F69E0A]'/> 
            <span className='text-xs font-medium'>Try Sample brief</span>
          </div>
        </div>
        <div className='mt-10 items-center flex flex-col justify-center'>
          <h1 className='font-bold text-3xl'>Craft your interview roadmap</h1>
          <span className='mt-2'>Three focused inputs-your target role, your resume, and your own story-</span>
          <span>turned into a calm, structed prepartion plan.</span>
        </div>
        <div className='flex flex-col gap-4'>
          <div className='p-2 mt-2 bg-[#242426] rounded-2xl'>
        <div className='p-5'>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center justify-center'>
                    <span className='rounded-full h-7 md:w-7 w-16 bg-yellow-900 text-[#F69E0A] flex items-center justify-center'>1</span>
                    <div>
                      <h1 className='text-xl'>Target job description</h1>
                      <span className='text-xs text-[#A3A3A3]'>Paste the role posting so we can extract key themes and completencies.</span>
                    </div>
                </div>
                <div className='text-sm text-[#A3A3A3]'>0 words</div>
            </div>
              <textarea name="" id="" placeholder='Paste the target job description, responsibilities, and qulifications here...' className='border bg-gray-950 text-slate-400 p-4 rounded-2xl border-none mt-5 h-[150px] w-[100%] outline-none'></textarea>
          </div>
        </div>
        <div className='p-2 mt-2 bg-[#242426] rounded-2xl'>
        <div className='p-5'>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center justify-center'>
                    <span className='rounded-full h-7 md:w-7 w-12 bg-yellow-900 text-[#F69E0A] flex items-center justify-center'>2</span>
                    <div>
                      <h1 className='text-xl'>Your resume</h1>
                      <span className='text-xs text-[#A3A3A3]'>Attach your Cv in PDF or DOCX format to align your experience.</span>
                    </div>
                </div>
            </div>
            <div>
              <div className='border bg-gray-950 p-2 flex justify-center  md:justify-between items-center rounded-2xl mt-5 h-[100px] border-none w-[100%] outline-none'>
                <div className='flex gap-3'>
                    <div className='md:flex items-center justify-center p-3 hidden bg-yellow-950 rounded-2xl text-[#F69E0A]'>
                      <FileTextSparklesIcon/>
                    </div>
                    <div className='hidden md:block'>
                      <h2 className='font-bold'>No resume selected yet</h2>
                      <span className='text-[#A3A3A3] text-sm'>PDF, DOCX, or TXT up to 10MB</span>
                    </div>
                </div>
                <button type="button" className='p-3 md:p-2 flex items-center justify-center gap-1 cursor-pointer hover:bg-[#c67f06] text-[#242426] bg-[#F69E0A] rounded-xl'>
                  <FileTextSparklesIcon className='' size={20}/>
                  <span className='font-medium'>Upload resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className='p-2 mt-2 bg-[#242426] rounded-2xl'>
        <div className='p-5'>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center justify-center'>
                    <span className='rounded-full h-7 md:w-7 w-16 bg-yellow-900 text-[#F69E0A] flex items-center justify-center'>3</span>
                    <div>
                      <h1 className='text-xl'>Self description</h1>
                      <span className='text-xs text-[#A3A3A3]'>Share your career story, interview data, or areas you want to strengthen</span>
                    </div>
                </div>
                <div className='text-sm text-[#A3A3A3]'>0 / 1200</div>
            </div>
              <textarea name="" id="" placeholder='Tell us about your backgroud target level, and what makes you uniquely qualified for this role...' className='border bg-gray-950 text-slate-400 p-4 rounded-2xl border-none mt-5 h-[150px] w-[100%] outline-none'></textarea>
          </div>
        </div>
        </div>
        <div className='flex justify-between mt-5'>
            <span className='text-sm text-[#A3A3A3]'>0 of 3 sections complete</span>
            <button type="button" className='p-2 flex items-center justify-center gap-1 cursor-pointer hover:bg-[#c67f06] text-[#242426] bg-[#F69E0A] rounded-full'>
                  <span className='font-medium'>Create my interview plan</span>
                  <ArrowRight className='' size={17}/>
            </button>
        </div>
    </section>
    </main>
  )
}

export default InterviewReportInputs
