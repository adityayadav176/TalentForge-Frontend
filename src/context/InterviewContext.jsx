    import { createContext } from 'react';
    import api from '../api';
    import { useState } from 'react';
    import { useNavigate } from 'react-router';
    export const InterviewContext = createContext();

    export const InterviewProvider = ({children}) => {
        const navigate = useNavigate();
        const [Reports, setReports] = useState([]);
        const [Report, setReport] = useState(null);
        const [Loading, setLoading] = useState(false);
        const [GeneratedReport, setGeneratedReport] = useState(null);

        const generateInterviewReport = async ({ selfDescription, jobDescription, resume }) => {
    if (!jobDescription || !selfDescription || !resume) {
        alert("All fields are required");
        return false;
    }

    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resume);

    try {
        setLoading(true);

        const response = await api.post("/interview", formData);

        if (response.status === 201) {
            const generatedReport = response.data.report;

            setGeneratedReport(generatedReport);

            navigate(`/report/${generatedReport._id}`);

            return true;
        }

        return false;
    } catch (error) {
        console.log("Error While Generating Reports", error);
        return false;
    } finally {
        setLoading(false);
    }
};

        const getInterviewById = async(interviewId) => {
            if(!interviewId) {
                alert("InterviewId is required");
                return;
            }
            try {
                setLoading(true);
                const response = await api.get(`/interview/report/${interviewId}`)
                setReport(response.data.Report);
            } catch (error) {
                console.log("Error while Fething the report", error)
            } finally {
                setLoading(false)
            }
        }

        const getAllInterviewReports = async() => {
            try {
                setLoading(true);
                const response = await api.get("/interview/reports")
                setReports(response.data.Reports);
            } catch (error) {
                console.log("Error While Fething reports", error);
            } finally {
                setLoading(false)
            }
        }
        return (
            <InterviewContext.Provider value={{Reports, GeneratedReport, Report, getAllInterviewReports, getInterviewById, generateInterviewReport, Loading}}>
                {children}
            </InterviewContext.Provider>
        )
    }