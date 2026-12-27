import { ArrowRight, Brain, File, FileText, FileTextSparklesIcon, LucideStars, Rocket } from 'lucide-react'
import React, { useRef, useState } from 'react'
import { useCredit, useInterviewReport } from '../Hooks/hook';
import { useNavigate } from 'react-router';

function InterviewReportInputs() {
  const {Credit} = useCredit();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [JobDescription, setJobDescription] = useState("")
  const [SelfDescription, setSelfDescription] = useState("")
  const [Resume, setResume] = useState("")
  const requiredSelfDescriptionLength = 1200;
  const {Loading, generateInterviewReport} = useInterviewReport();

  const handleSubmit = async() => {

    if(!JobDescription) {
      alert("Job Description is Required");
      return;
    }

    if(!SelfDescription) {
      alert("Self Description is required");
      return;
    }

    if(SelfDescription.length > 1200) {
      alert("Self Description Must be range between 0 - 1200");
      return;
    }

    try {
      const success = await generateInterviewReport({selfDescription: SelfDescription, jobDescription: JobDescription, resume: Resume})
       if (success) {
            setJobDescription("");
            setSelfDescription("");
            setResume("");

            fileRef.current.value = "";
        }
    } catch (error) {
      console.log("Interview Report Generating Error :", error)
    }
  }

  const jobWordCount = JobDescription.trim()
    ? JobDescription.trim().split(/\s+/).length
    : 0;

  const handleResume = (e) => {
    const selectedResume = e.target.files[0];

    if(!selectedResume) return;

    if(selectedResume.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB")
      e.target.value = "";
      return;
    }
        const allowedType = ["application/pdf"];

        if (!allowedType.includes(selectedResume.type)) {
            alert("Only PDF files are allowed");
            e.target.value = "";
            return;
        }
    if(selectedResume) {
      setResume(selectedResume);
    }
  }
  return (
    <>
    
{Credit.limitReached === true && ( <main className="flex text-[#F5F2EB] items-center justify-center font-serif bg-[#0E0E10]">
  <section className="border border-[#F59E0B] w-5xl p-5 bg-[#18181A] m-5 rounded-2xl">

    <div className="p-2 md:p-1 flex gap-2 font-serif w-fit items-center border bg-[#292011] text-[#FCD34D] rounded-2xl border-[#F59E0B]">
      <Rocket className="shrink-0" size={17} />
      <span className="font-bold text-sm">Unlock Higher Productivity</span>
    </div>

    <div className="xl:flex justify-between gap-6">
      <div className="flex-1">
        <h1 className="text-xl font-bold font-serif mt-5">
          Need more interview reports and higher request limits?
        </h1>

        <p className="text-[#A1A1AA] text-sm mt-3 leading-relaxed">
          Upgrade to Pro and get 5 monthly report credits, 
          higher request limits, and priority AI processing.
          Alternatively, purchase a one-time credit pack 
          without changing your current plan.
        </p>
      </div>

      <div className="flex flex-col xl:flex-row gap-2 font-serif mt-5 xl:mt-0">
        <button
          type="button"
          className="flex gap-2 p-2 h-fit rounded-full items-center justify-center bg-[#0E0E10] text-[#FAFAFA] border border-[#27272A]"
        >
          <span className="text-sm font-bold">
            Buy 5 Extra Credits · ₹199
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate("/plan-builder")}
          className="flex gap-2 p-2 items-center h-fit rounded-full justify-center bg-[#F59E0B] text-[#18181B] hover:bg-[#D97706]"
        >
          <span className="text-sm font-bold">
            Upgrade to Pro · ₹199/month
          </span>
          <ArrowRight className="shrink-0" />
        </button>
      </div>
    </div>
  </section>
</main>)}

  <main className='flex text-[#F5F2EB] items-center justify-center font-serif bg-[#0E0E10]'>
      <section className='items-center border-white w-5xl p-5 bg-[#18181A] m-5 rounded-2xl min-h-screen'>
        <div className="flex justify-between items-center">
    <div className="md:flex gap-2 items-center justify-center hidden">
        <div className="bg-[#30230D] p-2 text-[#F5A000] flex items-center justify-center h-8 w-8 rounded-full">
            <Brain size={25} />
        </div>
        <h1 className="text-xl font-medium">TalentForge</h1>
    </div>

    {/* Available Credits */}
    <div className="flex items-center mb-10 gap-2 border border-[#3F3420] bg-[#292011] rounded-full px-3 py-2">
        <LucideStars size={17} className="text-[#F69E0A]" />

        <span className="text-sm font-medium text-[#FCD34D]">
            {Credit.remainingTokens ?? 0} Credits Available
        </span>
    </div>

    <div className="md:flex items-center hidden gap-2 border-slate-800 border h-7 rounded-full px-2 py-2">
        <LucideStars size={16} className="text-[#F69E0A]" />
        <span className="text-xs font-medium">Try Sample Brief</span>
    </div>
</div>
        <div className=' items-center flex flex-col justify-center'>
          <h1 className='font-bold text-3xl'>Craft your interview roadmap</h1>
          <span className='mt-3'>Three focused inputs-your target role, your resume, and your own story-</span>
          <span>turned into a calm, structed prepartion plan.</span>
        </div>
        <div className='flex flex-col gap-4 mt-3'>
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
                <div className='text-sm text-[#A3A3A3]'>{jobWordCount} words</div>
            </div>
              <textarea name="" id="" value={JobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder='Paste the target job description, responsibilities, and qulifications here...' className='border overflow-x-hidden resize-none whitespace-pre-wrap break-words bg-gray-950 text-slate-400 p-4 rounded-2xl border-none mt-5 h-[150px] w-[100%] outline-none'></textarea>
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
              <div className='border bg-gray-950 p-2 flex md:flex-row flex-col gap-2 justify-center  md:justify-between items-center rounded-2xl mt-5 h-[100px] border-none w-[100%] outline-none'>
                <div className='flex gap-3'>
                    <div className='md:flex items-center justify-center p-3 hidden bg-yellow-950 rounded-2xl text-[#F69E0A]'>
                      <FileTextSparklesIcon/>
                    </div>
                    <div className='lg:flex flex-col justify-center items-center'>
                      {Resume ? <h2>{Resume.name} - {(Resume.size / 1024).toFixed(2)}</h2> : <h2 className=''>No resume selected yet</h2> }
                      {!Resume && <span className='text-[#A3A3A3] text-sm hidden'>PDF, DOCX, or TXT up to 10MB</span>}
                    </div>
                </div>
                <input
  type="file"
  ref={fileRef}
  onChange={handleResume}
  accept=".pdf,.doc,.docx"
  hidden
/>

                  <button type="button" onClick={() => fileRef.current.click()} className='p-3 md:p-2 flex items-center justify-center gap-1 cursor-pointer hover:bg-[#c67f06] text-[#242426] bg-[#F69E0A] rounded-xl'>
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
                <div className='text-sm text-[#A3A3A3] flex'><h1 className={`${SelfDescription.length > requiredSelfDescriptionLength ? "text-rose-800" : ""}`}>{SelfDescription.length}</h1> / 1200</div>
            </div>
              <textarea name="" id="" maxLength={requiredSelfDescriptionLength} onChange={(e) => setSelfDescription(e.target.value)} value={SelfDescription} placeholder='Tell us about your backgroud target level, and what makes you uniquely qualified for this role...' className='border overflow-x-hidden resize-none whitespace-pre-wrap break-words bg-gray-950 text-slate-400 p-4 rounded-2xl border-none mt-5 h-[150px] w-[100%] outline-none'></textarea>
          </div>
        </div>
        </div>
        <div className='flex-col xl:flex-row  justify-between mt-5'>
            <span className='text-sm text-[#A3A3A3]'>0 of 3 sections complete</span>
            <button
    type="button"
    disabled={Loading}
    onClick={handleSubmit}
    className="p-2 flex items-center justify-center mt-2 gap-1 rounded-full
    bg-[#F69E0A] text-[#242426] disabled:opacity-50
    disabled:cursor-not-allowed"
>
    <span>
        {Loading ? "Generating Report..." : "Create my interview plan"}
    </span>
    <ArrowRight size={17} />
</button>
        </div>
    </section>
    </main>
      </>
  )
}

export default InterviewReportInputs
