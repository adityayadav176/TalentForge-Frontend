
import React from "react";
import {
    ArrowRight,
    BrainCircuit,
    FileSearch,
    FilePenLine,
    MessageSquareText,
    Target,
    Eye,
    Sparkles,
    ShieldCheck,
    TrendingUp,
    Users,
    Zap
} from "lucide-react";
import { Link } from "react-router";

const features = [
    {
        icon: FileSearch,
        title: "AI Resume Analysis",
        description:
            "Analyze your resume, identify weaknesses, evaluate ATS compatibility, and discover opportunities to improve your professional profile."
    },
    {
        icon: FilePenLine,
        title: "AI Resume Generator",
        description:
            "Create professional, job-focused resumes that highlight your technical skills, projects, experience, and achievements."
    },
    {
        icon: BrainCircuit,
        title: "Smart Career Recommendations",
        description:
            "Discover missing skills, understand your strengths, and receive personalized recommendations for your target career."
    },
    {
        icon: MessageSquareText,
        title: "AI Interview Preparation",
        description:
            "Practice technical and behavioral questions with personalized interview reports and structured preparation roadmaps."
    }
];

const values = [
    {
        icon: Target,
        title: "Personalized Guidance",
        description:
            "Every career journey is different. We focus on recommendations based on your profile and career goals."
    },
    {
        icon: ShieldCheck,
        title: "Smarter Preparation",
        description:
            "Make better career decisions with structured insights, resume analysis, and interview preparation."
    },
    {
        icon: TrendingUp,
        title: "Continuous Improvement",
        description:
            "Identify areas for improvement and keep developing the skills needed for your next opportunity."
    }
];

function About() {
    return (
        <main className="min-h-screen bg-[#0E0E10] text-[#F5F2EB]">

            <section className="relative overflow-hidden px-5 py-24 md:py-32">
                <div className="absolute top-10 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-[#F5A000]/10 blur-[120px]" />

                <div className="relative max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 border border-[#F5A000]/30 bg-[#F5A000]/10 text-[#F5A000] px-4 py-2 rounded-full text-sm mb-7">
                        <Sparkles size={16} />
                        About TalentForge AI
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        Empowering Your Career
                        <span className="block text-[#F5A000] mt-2">
                            with Artificial Intelligence
                        </span>
                    </h1>

                    <p className="text-[#A3A3A3] max-w-3xl mx-auto mt-7 text-base md:text-lg leading-8">
                        TalentForge AI is an intelligent career development
                        platform designed to help job seekers build stronger
                        professional profiles, improve their resumes, identify
                        skill gaps, and prepare confidently for interviews.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-9">
                        <Link
                            to="/interviewReportInput"
                            className="flex items-center gap-2 bg-[#F5A000] text-[#18181A] px-6 py-3 rounded-xl font-semibold hover:bg-[#d98c00] transition"
                        >
                            Get Started
                            <ArrowRight size={18} />
                        </Link>

                        <a
                            href="#our-mission"
                            className="border border-[#343434] px-6 py-3 rounded-xl hover:bg-[#202022] transition"
                        >
                            Explore More
                        </a>
                    </div>
                </div>
            </section>

            <section id="our-mission" className="px-5 py-20 border-y border-[#292929] bg-[#141416]">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <span className="text-[#F5A000] text-sm font-semibold uppercase tracking-widest">
                            Our Mission
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                            Making Career Preparation
                            <span className="text-[#F5A000]"> Smarter and Simpler.</span>
                        </h2>

                        <p className="text-[#A3A3A3] mt-6 leading-8">
                            We believe finding the right opportunity should
                            not be a confusing or overwhelming process.
                            Our mission is to make career preparation more
                            accessible by bringing AI-powered resume analysis,
                            personalized recommendations, and interview
                            preparation together in one platform.
                        </p>
                    </div>

                    <div className="relative bg-[#1C1B1B] border border-[#333] rounded-3xl p-8 md:p-10">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-[#F5A000]/10 blur-[70px]" />

                        <div className="relative space-y-7">
                            <div className="flex items-center gap-4">
                                <div className="bg-[#30230D] text-[#F5A000] p-3 rounded-xl">
                                    <BrainCircuit size={26} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">AI-Powered Insights</h3>
                                    <p className="text-sm text-[#A3A3A3]">Understand your professional potential.</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-[#30230D] text-[#F5A000] p-3 rounded-xl">
                                    <Target size={26} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Career-Focused Guidance</h3>
                                    <p className="text-sm text-[#A3A3A3]">Work towards your target opportunities.</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-[#30230D] text-[#F5A000] p-3 rounded-xl">
                                    <TrendingUp size={26} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Continuous Growth</h3>
                                    <p className="text-sm text-[#A3A3A3]">Improve your profile with every step.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            <section className="px-5 py-24">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-[#F5A000] text-sm font-semibold uppercase tracking-widest">
                            What We Offer
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            Everything You Need to
                            <span className="text-[#F5A000]"> Move Forward</span>
                        </h2>

                        <p className="text-[#A3A3A3] mt-5 leading-7">
                            From improving your resume to preparing for your
                            next interview, TalentForge AI supports every
                            important step of your career journey.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={index}
                                    className="group bg-[#18181A] border border-[#2B2B2D] rounded-2xl p-7 hover:border-[#F5A000]/50 hover:-translate-y-1 transition duration-300"
                                >
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#30230D] text-[#F5A000] group-hover:bg-[#F5A000] group-hover:text-[#18181A] transition">
                                        <Icon size={25} />
                                    </div>

                                    <h3 className="text-xl font-semibold mt-6">
                                        {feature.title}
                                    </h3>

                                    <p className="text-[#A3A3A3] leading-7 mt-3">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            <section className="px-5 py-20 bg-[#141416] border-y border-[#292929]">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-14">
                        <span className="text-[#F5A000] text-sm font-semibold uppercase tracking-widest">
                            What Drives Us
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            Our Core Values
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={index}
                                    className="bg-[#1C1B1B] border border-[#303030] rounded-2xl p-7 text-center"
                                >
                                    <div className="mx-auto w-14 h-14 rounded-2xl bg-[#30230D] text-[#F5A000] flex items-center justify-center">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="text-xl font-semibold mt-5">
                                        {value.title}
                                    </h3>

                                    <p className="text-[#A3A3A3] leading-7 mt-3">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            <section className="px-5 py-24">
                <div className="max-w-4xl mx-auto text-center relative overflow-hidden bg-[#211A10] border border-[#F5A000]/20 rounded-3xl p-9 md:p-16">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-40 bg-[#F5A000]/10 blur-[80px]" />

                    <div className="relative">
                        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#F5A000] text-[#18181A] flex items-center justify-center">
                            <Zap size={28} />
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold mt-7">
                            Your Next Opportunity
                            <span className="block text-[#F5A000] mt-2">
                                Starts Here.
                            </span>
                        </h2>

                        <p className="text-[#C1BDB5] max-w-xl mx-auto mt-5 leading-7">
                            Your skills deserve to be recognized and your
                            potential deserves the right opportunity.
                            Start building a stronger career profile today.
                        </p>

                        <Link
                            to="/interviewReportInput"
                            className="inline-flex items-center gap-2 bg-[#F5A000] text-[#18181A] px-7 py-3 rounded-xl font-semibold mt-8 hover:bg-[#d98c00] transition"
                        >
                            Start Your Journey
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

export default About;
