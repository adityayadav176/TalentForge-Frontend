import React from 'react'
import { CalendarDaysIcon, Lightbulb, ChevronDown,CheckCircle2, CalendarDays,Layers, CircleAlert, CircleAlertIcon, CircleCheck, MessagesSquareIcon, ShellIcon, SlidersHorizontal, TriangleAlert } from "lucide-react"

function InterviewReport() {
  return (
    <main className='bg-[#0E0E10] min-h-screen text-[#F5F2EB]'>
        <div className='flex flex-col items-center justify-center lg:p-10 mr-5 ml-5 pt-5'>
            <div className='grid grid-cols-1 md:grid-cols-2 w-full mx-auto gap-6'>
                <div className='bg-[#1C1B1B] min-h-[50vh] w-full p-5 sm:p-7 lg:p-10 rounded-2xl min-w-0'>
    <div className='flex gap-2 text-[#F5A000] bg-[#30230D] w-fit max-w-full px-2 py-1 rounded-2xl border border-[#604516] items-center'>
        <CircleCheck size={18} className='shrink-0'/>
        <span className='text-xs sm:text-sm'>AI Interview Readiness Report</span>
    </div>

    <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 font-serif leading-tight'>
        Senior Full-Stack Engineer
    </h1>

    <p className='text-[#A69F96] mt-4 text-sm leading-relaxed'>
        Tailored analysis comparing your resume and self-description against the target job requirements, with targeted questions and a 14-day preparation roadmap.
    </p>

    <div className='flex flex-wrap gap-2 sm:gap-3 lg:gap-4 mt-8 lg:mt-12'>
        <div className='flex gap-2 items-center justify-center rounded-2xl border border-[#302D2A] px-3 py-2'>
            <CircleAlertIcon size={17} className='text-[#F59E0B] shrink-0'/>
            <span className='font-bold text-xs sm:text-sm whitespace-nowrap'>4 Skill Gaps</span>
        </div>

        <div className='flex gap-2 items-center justify-center rounded-2xl border border-[#302D2A] px-3 py-2'>
            <MessagesSquareIcon size={17} className='text-[#F59E0B] shrink-0'/>
            <span className='font-bold text-xs sm:text-sm whitespace-nowrap'>7 Tailored Questions</span>
        </div>

        <div className='flex gap-2 items-center justify-center rounded-2xl border border-[#302D2A] px-3 py-2'>
            <CalendarDaysIcon size={16} className='text-[#F59E0B] shrink-0'/>
            <span className='font-bold text-xs sm:text-sm whitespace-nowrap'>14-Day Plan</span>
        </div>
    </div>
</div>
                

<div className='bg-[#1C1B1B] min-h-[50vh] p-5 sm:p-6 lg:p-8 rounded-2xl border border-[#292727]'>
    <div className='flex items-center justify-between'>
        <div>
            <span className='text-[#F5A000] text-xs font-bold tracking-wider'>
                MATCH SCORE
            </span>
            <h1 className='font-bold text-xl sm:text-2xl font-serif mt-1'>
                Role Alignment
            </h1>
        </div>

        <div className='rounded-full flex text-[#F5A000] bg-[#30230D] items-center justify-center p-3'>
            <ShellIcon size={22} />
        </div>
    </div>

    <div className='flex flex-col sm:flex-row items-center gap-5 sm:gap-6 mt-8'>
        <div
            className='w-25 h-25 shrink-0 rounded-full flex items-center justify-center'
            style={{
                background: 'conic-gradient(#F5A000 0% 84%, #30230D 84% 100%)'
            }}
        >
            <div className='w-20 h-20 rounded-full bg-[#1C1B1B] flex flex-col items-center justify-center'>
                <span className='text-3xl font-bold'>84</span>
                <span className='text-xs text-gray-400'>/ 100</span>
            </div>
        </div>

        <div className='flex-1 w-full'>
            <p className='text-sm text-gray-400 leading-relaxed'>
                Strong overlap in TypeScript, distributed APIs, and product
                ownership. Closing two high-priority gaps will bring you to peak readiness.
            </p>

            <div className='w-full h-1.5 bg-[#302F2F] rounded-full mt-4 overflow-hidden'>
                <div className='w-[84%] h-full bg-[#F5A000] rounded-full'></div>
            </div>
        </div>
    </div>

    <div className='grid grid-cols-3 gap-2 sm:gap-4 border-t border-[#302F2F] mt-7 pt-5'>
        <div>
            <p className='text-[11px] sm:text-xs text-gray-400'>Technical</p>
            <h2 className='text-base sm:text-lg font-bold mt-1'>4 Qs</h2>
        </div>

        <div>
            <p className='text-[11px] sm:text-xs text-gray-400'>Behavioral</p>
            <h2 className='text-base sm:text-lg font-bold mt-1'>3 Qs</h2>
        </div>

        <div>
            <p className='text-[11px] sm:text-xs text-gray-400'>Roadmap</p>
            <h2 className='text-base sm:text-lg font-bold mt-1'>14 Days</h2>
        </div>
    </div>
</div>



<section className='w-full min-w-0 col-span-full mt-10'>

    <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-6'>
        <div>
            <h2 className='text-2xl sm:text-3xl font-bold font-serif'>Identified Skill Gaps</h2>
            <p className='text-sm text-[#A69F96] mt-2 leading-relaxed'>
                Areas where your resume or self-description needs sharper evidence against the job requirements.
            </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
            <button className='bg-[#F5A000] text-black text-xs font-semibold px-4 py-2 rounded-full'>All (4)</button>
            <button className='bg-[#1C1B1B] text-gray-400 text-xs px-4 py-2 rounded-full border border-[#302D2A]'>High (1)</button>
            <button className='bg-[#1C1B1B] text-gray-400 text-xs px-4 py-2 rounded-full border border-[#302D2A]'>Medium (2)</button>
            <button className='bg-[#1C1B1B] text-gray-400 text-xs px-4 py-2 rounded-full border border-[#302D2A]'>Low (1)</button>
        </div>
    </div>

    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-full'>

        <div className='bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 flex items-center gap-4 min-w-0'>
            <div className='shrink-0 bg-[#481B25] text-[#FB6474] rounded-xl p-3'>
                <CircleAlert size={20}/>
            </div>
            <div className='flex-1 min-w-0'>
                <h3 className='text-sm sm:text-base font-bold leading-snug'>Idempotent Payment Ledgers & Double-Entry Reconciliation</h3>
                <p className='text-xs sm:text-sm text-[#A69F96] mt-2 leading-relaxed'>Required in core billing workflows; not explicitly demonstrated in current project bullets.</p>
            </div>
            <span className='shrink-0 text-[10px] font-bold text-[#FB6474] bg-[#481B25] border border-[#702B36] rounded-full px-3 py-1.5'>HIGH</span>
        </div>

        <div className='bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 flex items-center gap-4 min-w-0'>
            <div className='shrink-0 bg-[#30230D] text-[#F5A000] rounded-xl p-3'>
                <TriangleAlert size={20}/>
            </div>
            <div className='flex-1 min-w-0'>
                <h3 className='text-sm sm:text-base font-bold leading-snug'>Multi-Region Kubernetes Failover & Canary Rollbacks</h3>
                <p className='text-xs sm:text-sm text-[#A69F96] mt-2 leading-relaxed'>Resume mentions Docker and CI/CD, but lacks zero-downtime multi-region orchestration specifics.</p>
            </div>
            <span className='shrink-0 text-[10px] font-bold text-[#F5A000] bg-[#30230D] border border-[#604516] rounded-full px-3 py-1.5'>MEDIUM</span>
        </div>

        <div className='bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 flex items-center gap-4 min-w-0'>
            <div className='shrink-0 bg-[#30230D] text-[#F5A000] rounded-xl p-3'>
                <TriangleAlert size={20}/>
            </div>
            <div className='flex-1 min-w-0'>
                <h3 className='text-sm sm:text-base font-bold leading-snug'>GraphQL Federation & Distributed Query Caching</h3>
                <p className='text-xs sm:text-sm text-[#A69F96] mt-2 leading-relaxed'>Experience shows REST and single-schema GraphQL; role expects federated subgraph performance tuning.</p>
            </div>
            <span className='shrink-0 text-[10px] font-bold text-[#F5A000] bg-[#30230D] border border-[#604516] rounded-full px-3 py-1.5'>MEDIUM</span>
        </div>

        <div className='bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 flex items-center gap-4 min-w-0'>
            <div className='shrink-0 bg-[#10372C] text-[#34D399] rounded-xl p-3'>
                <SlidersHorizontal size={20}/>
            </div>
            <div className='flex-1 min-w-0'>
                <h3 className='text-sm sm:text-base font-bold leading-snug'>OpenTelemetry Custom Span Instrumentation</h3>
                <p className='text-xs sm:text-sm text-[#A69F96] mt-2 leading-relaxed'>Minor gap: you use Datadog logs, so framing distributed trace propagation will close this quickly.</p>
            </div>
            <span className='shrink-0 text-[10px] font-bold text-[#34D399] bg-[#10372C] border border-[#175B46] rounded-full px-3 py-1.5'>LOW</span>
        </div>

    </div>
</section>
            
<section className='w-full col-span-full min-w-0 mt-12'>

    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6'>
        <div>
            <h2 className='text-2xl sm:text-3xl font-bold font-serif'>
                Tailored Interview Questions
            </h2>
            <p className='text-sm text-[#A69F96] mt-2'>
                Inspect what the interviewer is evaluating and practice with structured sample answers.
            </p>
        </div>

        <div className='flex items-center gap-1 bg-[#1C1B1B] border border-[#292727] rounded-full p-1 w-fit shrink-0'>
            <button className='bg-[#F5A000] text-black text-xs font-semibold px-4 py-2 rounded-full'>
                Technical (4)
            </button>
            <button className='text-gray-400 text-xs px-4 py-2 rounded-full'>
                Behavioral (3)
            </button>
        </div>
    </div>

    <div className='w-full space-y-4'>

        <details open className='w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl overflow-hidden group'>
            <summary className='flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none'>
                <div className='min-w-0'>
                    <span className='text-xs text-[#F5A000] font-bold tracking-wider'>Technical · Q1</span>
                    <h3 className='text-sm sm:text-base font-bold mt-2 leading-relaxed'>
                        How would you design an idempotent checkout API that guarantees zero duplicate charges under client retries and network partitions?
                    </h3>
                </div>
                <ChevronDown size={20} className='shrink-0 text-gray-400 transition-transform group-open:rotate-180'/>
            </summary>

            <div className='px-5 sm:px-6 pb-6 border-t border-[#292727]'>
                <div className='bg-[#101011] rounded-xl p-4 mt-4'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <Lightbulb size={16}/> INTERVIEWER INTENTION
                    </div>
                    <p className='text-sm text-[#A69F96] leading-relaxed'>
                        Evaluates your grasp of distributed state consistency, idempotency keys, database locking vs. optimistic concurrency, and how you handle partial failures between your database and third-party payment processors.
                    </p>
                </div>

                <div className='mt-5'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <CheckCircle2 size={16}/> SAMPLE ANSWER
                    </div>
                    <p className='text-sm text-[#C5C0B8] leading-relaxed'>
                        Require clients to send a UUID <code className='text-[#F5A000] bg-[#30230D] px-1 rounded'>Idempotency-Key</code> header per checkout attempt. Atomically store the key in an idempotency_records table. If the key already exists with a different payload, return an error. If completed, replay the stored response. Execute ledger writes inside a database transaction and reconcile ambiguous payment timeouts asynchronously using webhooks and an outbox worker.
                    </p>
                </div>
            </div>
        </details>

        <details className='w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl overflow-hidden group'>
            <summary className='flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none'>
                <div className='min-w-0'>
                    <span className='text-xs text-[#F5A000] font-bold tracking-wider'>Technical · Q2</span>
                    <h3 className='text-sm sm:text-base font-bold mt-2 leading-relaxed'>
                        Walk through how you would diagnose and fix an N+1 query bottleneck in a federated GraphQL gateway serving 12k RPM.
                    </h3>
                </div>
                <ChevronDown size={20} className='shrink-0 text-gray-400 transition-transform group-open:rotate-180'/>
            </summary>

            <div className='px-5 sm:px-6 pb-6 border-t border-[#292727]'>
                <div className='bg-[#101011] rounded-xl p-4 mt-4'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <Lightbulb size={16}/> INTERVIEWER INTENTION
                    </div>
                    <p className='text-sm text-[#A69F96] leading-relaxed'>
                        Evaluates GraphQL query execution, DataLoader batching, caching strategies, database profiling, and distributed gateway performance.
                    </p>
                </div>

                <div className='mt-5'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <CheckCircle2 size={16}/> SAMPLE ANSWER
                    </div>
                    <p className='text-sm text-[#C5C0B8] leading-relaxed'>
                        First inspect distributed traces and database query metrics to identify repeated queries. Introduce DataLoader for request-level batching, optimize resolver execution, and use Redis caching where appropriate. Finally, load-test the gateway and monitor p95 latency, query counts, and cache hit rates.
                    </p>
                </div>
            </div>
        </details>

        <details className='w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl overflow-hidden group'>
            <summary className='flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none'>
                <div className='min-w-0'>
                    <span className='text-xs text-[#F5A000] font-bold tracking-wider'>Technical · Q3</span>
                    <h3 className='text-sm sm:text-base font-bold mt-2 leading-relaxed'>
                        How do you structure React state and optimistic updates for a real-time collaborative dashboard without stale UI drift?
                    </h3>
                </div>
                <ChevronDown size={20} className='shrink-0 text-gray-400 transition-transform group-open:rotate-180'/>
            </summary>

            <div className='px-5 sm:px-6 pb-6 border-t border-[#292727]'>
                <div className='bg-[#101011] rounded-xl p-4 mt-4'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <Lightbulb size={16}/> INTERVIEWER INTENTION
                    </div>
                    <p className='text-sm text-[#A69F96] leading-relaxed'>
                        Tests React state management, optimistic UI patterns, WebSocket synchronization, race conditions, and conflict resolution.
                    </p>
                </div>

                <div className='mt-5'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <CheckCircle2 size={16}/> SAMPLE ANSWER
                    </div>
                    <p className='text-sm text-[#C5C0B8] leading-relaxed'>
                        Keep server state separate from local UI state. Apply optimistic updates immediately, assign unique operation IDs, and synchronize changes through WebSockets. Use version numbers to detect stale updates, reconcile server responses, and roll back failed optimistic operations.
                    </p>
                </div>
            </div>
        </details>

        <details className='w-full bg-[#1C1B1B] border border-[#292727] rounded-2xl overflow-hidden group'>
            <summary className='flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none'>
                <div className='min-w-0'>
                    <span className='text-xs text-[#F5A000] font-bold tracking-wider'>Technical · Q4</span>
                    <h3 className='text-sm sm:text-base font-bold mt-2 leading-relaxed'>
                        How would you design a fault-tolerant background job processing system using Redis, BullMQ, and multiple workers?
                    </h3>
                </div>
                <ChevronDown size={20} className='shrink-0 text-gray-400 transition-transform group-open:rotate-180'/>
            </summary>

            <div className='px-5 sm:px-6 pb-6 border-t border-[#292727]'>
                <div className='bg-[#101011] rounded-xl p-4 mt-4'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <Lightbulb size={16}/> INTERVIEWER INTENTION
                    </div>
                    <p className='text-sm text-[#A69F96] leading-relaxed'>
                        Evaluates queue architecture, retry policies, dead-letter queues, worker concurrency, and fault recovery.
                    </p>
                </div>

                <div className='mt-5'>
                    <div className='flex items-center gap-2 text-[#F5A000] text-xs font-bold mb-3'>
                        <CheckCircle2 size={16}/> SAMPLE ANSWER
                    </div>
                    <p className='text-sm text-[#C5C0B8] leading-relaxed'>
                        Use BullMQ queues with multiple horizontally scalable workers. Configure exponential backoff retries, job timeouts, and concurrency limits. Make job handlers idempotent, monitor failed jobs, and use dead-letter handling for repeatedly failing tasks.
                    </p>
                </div>
            </div>
        </details>

    </div>
</section>

<section className='w-full col-span-full min-w-0 mt-12'>

    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6'>
        <div>
            <h2 className='text-2xl sm:text-3xl font-bold font-serif'>14-Day Preparation Roadmap</h2>
            <p className='text-sm text-[#A69F96] mt-2'>
                Select any day to inspect its focus and check off daily tasks, or expand all 14 days.
            </p>
        </div>

        <button className='flex items-center gap-2 bg-[#1C1B1B] border border-[#302D2A] rounded-full px-4 py-2 text-xs font-semibold text-[#F5A000] w-fit shrink-0'>
            <Layers size={15}/>
            View All 14 Days
        </button>
    </div>

    <div className='grid grid-cols-4 sm:grid-cols-7 gap-2 mb-5'>
        <button className='bg-[#F5A000] text-black font-bold rounded-xl py-3 text-sm'>01</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>02</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>03</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>04</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>05</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>06</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>07</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>08</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>09</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>10</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>11</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>12</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>13</button>
        <button className='bg-[#1C1B1B] border border-[#292727] rounded-xl py-3 text-sm text-gray-400'>14</button>
    </div>

    <div className='bg-[#1C1B1B] border border-[#292727] rounded-2xl p-5 sm:p-7'>
        <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#302D2A] pb-5 mb-5'>
            <div>
                <span className='text-xs font-bold text-[#F5A000] tracking-wider'>DAY 01 OF 14</span>
                <h3 className='text-xl sm:text-2xl font-bold font-serif mt-2'>
                    Idempotent APIs & Payment Ledger Fundamentals
                </h3>
            </div>
            <span className='text-xs text-gray-400 shrink-0'>0 / 3 completed</span>
        </div>

        <div className='space-y-3'>
            <label className='flex items-start gap-3 bg-[#101011] border border-[#292727] rounded-xl p-4 cursor-pointer'>
                <input type='checkbox' className='accent-[#F5A000] mt-0.5 shrink-0'/>
                <span className='text-sm'>Design an idempotency-key schema with request-hash validation</span>
            </label>

            <label className='flex items-start gap-3 bg-[#101011] border border-[#292727] rounded-xl p-4 cursor-pointer'>
                <input type='checkbox' className='accent-[#F5A000] mt-0.5 shrink-0'/>
                <span className='text-sm'>Trace double-entry ledger writes inside a serializable transaction</span>
            </label>

            <label className='flex items-start gap-3 bg-[#101011] border border-[#292727] rounded-xl p-4 cursor-pointer'>
                <input type='checkbox' className='accent-[#F5A000] mt-0.5 shrink-0'/>
                <span className='text-sm'>Review webhook reconciliation and outbox worker patterns</span>
            </label>
        </div>
    </div>
</section>

        
                <div>

                </div>
            </div>
        </div>
    </main>
  )
}

export default InterviewReport
