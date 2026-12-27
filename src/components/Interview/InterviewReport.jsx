
import React, { useEffect, useState } from 'react'
import { CalendarDaysIcon, Lightbulb, ChevronDown, CheckCircle2, Layers, CircleAlert, CircleAlertIcon, CircleCheck, MessagesSquareIcon, ShellIcon, SlidersHorizontal, TriangleAlert } from "lucide-react"
import { useInterviewReport } from "../../Hooks/hook.js"
import { useParams } from 'react-router'

function InterviewReport() {
    const { reportId } = useParams()
    const { GeneratedReport, getInterviewById, Report } = useInterviewReport()
    const activeReport = reportId ? Report : GeneratedReport

    const score = activeReport?.matchScore || 0
    const Tailored = activeReport?.technicalQuestions || []
    const Behaviroal = activeReport?.behavioralQuestions || []
    const preparationPlan = activeReport?.preparationPlan || []
    const skillGaps = activeReport?.skillGaps || []

    const totalTechnical = Tailored.length
    const totalSkillGap = skillGaps.length
    const totalBehavioral = Behaviroal.length

    const [ShowTailored, setShowTailored] = useState(true)
    const [ShowBehavioral, setShowBehavioral] = useState(false)
    const [selectedDay, setselectedDay] = useState(1)
    const [completedTasks, setCompletedTasks] = useState({})
    const [ShowAllDays, setShowAllDays] = useState(false)
    const [selectedSeverity, setSelectedSeverity] = useState("all")

    const highCount = skillGaps.filter(item => item.severity?.toLowerCase() === "high").length
    const mediumCount = skillGaps.filter(item => item.severity?.toLowerCase() === "medium").length
    const lowCount = skillGaps.filter(item => item.severity?.toLowerCase() === "low").length

    const filteredSkillGaps = skillGaps.filter(item =>
        selectedSeverity === "all" || item.severity?.toLowerCase() === selectedSeverity
    )

    const totalDays = preparationPlan.reduce((max, item) => Math.max(max, item.day), 0)

    useEffect(() => {
        if (reportId) getInterviewById(reportId)
    }, [reportId])

    return (
        <main className="bg-[#0E0E10] min-h-screen text-[#F5F2EB]">
            <div className="w-full px-5 pt-5 lg:px-10 pb-10 lg:pt-10">

                <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6">
                    <div className="bg-[#1C1B1B] min-h-[50vh] w-full p-5 sm:p-7 lg:p-10 rounded-2xl min-w-0">
                        <div className="flex gap-2 text-[#F5A000] bg-[#30230D] w-fit max-w-full px-2 py-1 rounded-2xl border border-[#604516] items-center">
                            <CircleCheck size={18} className="shrink-0" />
                            <span className="text-xs sm:text-sm">AI Interview Readiness Report</span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 font-serif leading-tight">
                            {activeReport?.title}
                        </h1>

                        <p className="text-[#A69F96] mt-4 text-sm leading-relaxed">
                            Tailored analysis comparing your resume and self-description against the target job requirements, with targeted questions and a {totalDays}-day preparation roadmap.
                        </p>

                        <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 mt-8 lg:mt-30">
                            <div className="flex gap-2 items-center justify-center rounded-2xl border border-[#302D2A] px-3 py-2">
                                <CircleAlertIcon size={17} className="text-[#F59E0B] shrink-0" />
                                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">{totalSkillGap} SkillGap</span>
                            </div>

                            <div className="flex gap-2 items-center justify-center rounded-2xl border border-[#302D2A] px-3 py-2">
                                <MessagesSquareIcon size={17} className="text-[#F59E0B] shrink-0" />
                                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">{totalTechnical} Technical Questions</span>
                            </div>

                            <div className="flex gap-2 items-center justify-center rounded-2xl border border-[#302D2A] px-3 py-2">
                                <CalendarDaysIcon size={16} className="text-[#F59E0B] shrink-0" />
                                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">{totalDays || 0} day Plan</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#1C1B1B] min-h-[50vh] w-full p-5 sm:p-6 lg:p-8 rounded-2xl border border-[#292727]">
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-[#F5A000] text-xs font-bold tracking-wider">MATCH SCORE</span>
                                <h1 className="font-bold text-xl sm:text-2xl font-serif mt-1">Role Alignment</h1>
                            </div>

                            <div className="rounded-full flex text-[#F5A000] bg-[#30230D] items-center justify-center p-3">
                                <ShellIcon size={22} />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 mt-8">
                            <div className="w-25 h-25 shrink-0 rounded-full flex items-center justify-center" style={{ background: `conic-gradient(#F5A000 0% ${score}%, #30230D ${score}% 100%)` }}>
                                <div className="w-20 h-20 rounded-full bg-[#1C1B1B] flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold">{score}</span>
                                    <span className="text-xs text-gray-400">/ 100</span>
                                </div>
                            </div>

                            <div className="flex-1 w-full">
                                <p className="text-sm text-gray-400 leading-relaxed">
    {skillGaps.length > 0
        ? `Your profile has a ${score}% match with this job. Focus on improving ${skillGaps.slice(0, 2).join(" and ")} to strengthen your readiness.`
        : `Your profile has a ${score}% match with this job. Keep strengthening your skills and preparing for the interview.`
    }
</p>
                                <div className="w-full h-1.5 bg-[#302F2F] rounded-full mt-4 overflow-hidden">
                                    <div className="h-full bg-[#F5A000] rounded-full" style={{ width: `${score}%` }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-[#302F2F] mt-7 pt-5">
                            <div>
                                <p className="text-[11px] sm:text-xs text-gray-400">Technical</p>
                                <h2 className="text-base sm:text-lg font-bold mt-1">{totalTechnical} Qs</h2>
                            </div>
                            <div>
                                <p className="text-[11px] sm:text-xs text-gray-400">Behavioral</p>
                                <h2 className="text-base sm:text-lg font-bold mt-1">{totalBehavioral} Qs</h2>
                            </div>
                            <div>
                                <p className="text-[11px] sm:text-xs text-gray-400">Roadmap</p>
                                <h2 className="text-base sm:text-lg font-bold mt-1">{totalDays || 0} Days</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="w-full mt-10">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-serif">Identified Skill Gaps</h2>
                            <p className="text-sm text-[#A69F96] mt-2 leading-relaxed">
                                Areas where your resume or self-description needs sharper evidence against the job requirements.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button onClick={() => setSelectedSeverity("all")} className={`${selectedSeverity === "all" ? "bg-[#F5A000] text-black" : "bg-[#1C1B1B] text-gray-400"} text-xs font-semibold px-4 py-2 rounded-full`}>
                                All ({highCount + mediumCount + lowCount})
                            </button>
                            <button onClick={() => setSelectedSeverity("high")} className={`${selectedSeverity === "high" ? "bg-[#F5A000] text-black" : "bg-[#1C1B1B] text-gray-400"} text-xs px-4 py-2 rounded-full border border-[#302D2A]`}>
                                High ({highCount})
                            </button>
                            <button onClick={() => setSelectedSeverity("medium")} className={`${selectedSeverity === "medium" ? "bg-[#F5A000] text-black" : "bg-[#1C1B1B] text-gray-400"} text-xs px-4 py-2 rounded-full border border-[#302D2A]`}>
                                Medium ({mediumCount})
                            </button>
                            <button onClick={() => setSelectedSeverity("low")} className={`${selectedSeverity === "low" ? "bg-[#F5A000] text-black" : "bg-[#1C1B1B] text-gray-400"} text-xs px-4 py-2 rounded-full border border-[#302D2A]`}>
                                Low ({lowCount})
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                        {filteredSkillGaps.map((item, index) => {
                            const severity = item?.severity?.toLowerCase() || "low"
                            const severityStyles = {
                                high: { icon: "bg-[#481B25] text-[#FB6474]", badge: "text-[#FB6474] bg-[#481B25] border-[#702B36]", Icon: CircleAlert },
                                medium: { icon: "bg-[#30230D] text-[#F5A000]", badge: "text-[#F5A000] bg-[#30230D] border-[#604516]", Icon: TriangleAlert },
                                low: { icon: "bg-[#10372C] text-[#34D399]", badge: "text-[#34D399] bg-[#10372C] border-[#175B46]", Icon: SlidersHorizontal }
                            }

                            const style = severityStyles[severity] || severityStyles.low
                            const SeverityIcon = style.Icon

                            return (
                                <div key={index} className="bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 flex items-center gap-4 min-w-0">
                                    <div className={`shrink-0 rounded-xl p-3 ${style.icon}`}>
                                        <SeverityIcon size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm sm:text-base font-bold leading-snug">{item.skill}</h3>
                                    </div>
                                    <span className={`${style.badge} shrink-0 text-[10px] font-bold rounded-full px-3 py-1.5`}>
                                        {severity.toUpperCase()}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </section>

                <section className="w-full mt-12">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-serif">Tailored Interview Questions</h2>
                            <p className="text-sm text-[#A69F96] mt-2">
                                Inspect what the interviewer is evaluating and practice with structured sample answers.
                            </p>
                        </div>

                        <div className="flex items-center gap-1 bg-[#1C1B1B] border border-[#292727] rounded-full p-1 w-fit shrink-0">
                            <button onClick={() => { setShowTailored(true); setShowBehavioral(false) }} className={`${ShowTailored ? "bg-[#F5A000] text-black" : "text-gray-400"} cursor-pointer text-xs font-semibold px-4 py-2 rounded-full`}>
                                Technical ({totalTechnical})
                            </button>
                            <button onClick={() => { setShowBehavioral(true); setShowTailored(false) }} className={`${ShowBehavioral ? "bg-[#F5A000] text-black" : "text-gray-400"} cursor-pointer text-xs px-4 py-2 rounded-full`}>
                                Behavioral ({totalBehavioral})
                            </button>
                        </div>
                    </div>

                    <div className="w-full space-y-4">
                        {ShowTailored && Tailored.map((item, index) => (
                            <details open className="w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl overflow-hidden group" key={item.question}>
                                <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none">
                                    <div className="min-w-0">
                                        <span className="text-xs text-[#F5A000] font-bold tracking-wider">Technical · Q{index + 1}</span>
                                        <h3 className="text-sm sm:text-base font-bold mt-2 leading-relaxed">{item.question}</h3>
                                    </div>
                                    <ChevronDown size={20} className="shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
                                </summary>
                                <div className="px-5 sm:px-6 pb-6 border-t border-[#292727]">
                                    <div className="bg-[#101011] rounded-xl p-4 mt-4">
                                        <div className="flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3">
                                            <Lightbulb size={16} /> INTERVIEWER INTENTION
                                        </div>
                                        <p className="text-sm text-[#A69F96] leading-relaxed">{item.intention}</p>
                                    </div>
                                    <div className="mt-5">
                                        <div className="flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3">
                                            <CheckCircle2 size={16} /> SAMPLE ANSWER
                                        </div>
                                        <p className="text-sm text-[#C5C0B8] leading-relaxed">{item.answer}</p>
                                    </div>
                                </div>
                            </details>
                        ))}

                        {ShowBehavioral && Behaviroal.map((item, index) => (
                            <details open className="w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl overflow-hidden group" key={item.question}>
                                <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none">
                                    <div className="min-w-0">
                                        <span className="text-xs text-[#F5A000] font-bold tracking-wider">Behavioral · Q{index + 1}</span>
                                        <h3 className="text-sm sm:text-base font-bold mt-2 leading-relaxed">{item.question}</h3>
                                    </div>
                                    <ChevronDown size={20} className="shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
                                </summary>
                                <div className="px-5 sm:px-6 pb-6 border-t border-[#292727]">
                                    <div className="bg-[#101011] rounded-xl p-4 mt-4">
                                        <div className="flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3">
                                            <Lightbulb size={16} /> INTERVIEWER INTENTION
                                        </div>
                                        <p className="text-sm text-[#A69F96] leading-relaxed">{item.intention}</p>
                                    </div>
                                    <div className="mt-5">
                                        <div className="flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3">
                                            <CheckCircle2 size={16} /> SAMPLE ANSWER
                                        </div>
                                        <p className="text-sm text-[#C5C0B8] leading-relaxed">{item.answer}</p>
                                    </div>
                                </div>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="w-full mt-12">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-serif">{totalDays || 0}-Day Preparation Roadmap</h2>
                            <p className="text-sm text-[#A69F96] mt-2">
                                Select any day to inspect its focus and check off daily tasks, or expand all {totalDays || 0} days.
                            </p>
                        </div>

                        <button onClick={() => setShowAllDays(prev => !prev)} className="flex items-center gap-2 bg-[#1C1B1B] border border-[#302D2A] rounded-full px-4 py-2 text-xs font-semibold text-[#F5A000] w-fit shrink-0">
                            <Layers size={15} />
                            {ShowAllDays ? "Show Selected Day" : `View All ${totalDays} Days`}
                        </button>
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-5">
                        {preparationPlan.map(item => (
                            <button key={item.day} onClick={() => setselectedDay(item.day)} className={`rounded-xl py-3 text-sm font-medium transition-colors ${selectedDay === item.day ? "bg-[#F5A000] text-black font-bold" : "bg-[#1C1B1B] border border-[#292727] text-gray-400"}`}>
                                {String(item.day).padStart(2, "0")}
                            </button>
                        ))}
                    </div>
                </section>

                {ShowAllDays ? (
                    <div className="grid w-full min-w-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {preparationPlan.map(item => {
                            const completedCount = item.tasks.filter((_, index) => completedTasks[`${item.day}-${index}`]).length

                            return (
                                <div key={item.day} className="w-full min-w-0 bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-[#302D2A] pb-5 mb-5">
                                        <div>
                                            <span className="text-xs font-bold text-[#F5A000] tracking-wider">DAY {item.day} OF {totalDays}</span>
                                            <h3 className="text-xl sm:text-2xl font-bold font-serif mt-2">{item.focus}</h3>
                                        </div>
                                        <span className="text-xs text-gray-400 shrink-0">{completedCount} / {item.tasks.length} completed</span>
                                    </div>

                                    <div className="space-y-3">
                                        {item.tasks.map((task, index) => {
                                            const taskKey = `${item.day}-${index}`
                                            const isCompleted = !!completedTasks[taskKey]

                                            return (
                                                <label key={taskKey} className="flex items-start gap-3 bg-[#101011] border border-[#292727] rounded-xl p-4 cursor-pointer">
                                                    <input type="checkbox" checked={isCompleted} onChange={e => setCompletedTasks(prev => ({ ...prev, [taskKey]: e.target.checked }))} className="accent-[#F5A000] mt-0.5 shrink-0" />
                                                    <span className={`text-sm ${isCompleted ? "line-through text-gray-500" : ""}`}>{task}</span>
                                                </label>
                                            )
                                        })}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    preparationPlan.filter(item => item.day === selectedDay).map(item => {
                        const completedCount = item.tasks.filter((_, index) => completedTasks[`${item.day}-${index}`]).length

                        return (
                            <div key={item.day} className="w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 sm:p-7">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#302D2A] pb-5 mb-5">
                                    <div>
                                        <span className="text-xs font-bold text-[#F5A000] tracking-wider">DAY {item.day} OF {totalDays}</span>
                                        <h3 className="text-xl sm:text-2xl font-bold font-serif mt-2">{item.focus}</h3>
                                    </div>
                                    <span className="text-xs text-gray-400 shrink-0">{completedCount} / {item.tasks.length} completed</span>
                                </div>

                                <div className="space-y-3">
                                    {item.tasks.map((task, index) => {
                                        const taskKey = `${item.day}-${index}`
                                        const isCompleted = !!completedTasks[taskKey]

                                        return (
                                            <label key={taskKey} className="flex items-start gap-3 bg-[#101011] border border-[#292727] rounded-xl p-4 cursor-pointer">
                                                <input type="checkbox" checked={isCompleted} onChange={e => setCompletedTasks(prev => ({ ...prev, [taskKey]: e.target.checked }))} className="accent-[#F5A000] mt-0.5 shrink-0" />
                                                <span className={`text-sm ${isCompleted ? "line-through text-gray-500" : ""}`}>{task}</span>
                                            </label>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })
                )}
            </div>
        </main>
    )
}

export default InterviewReport
