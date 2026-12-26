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

        const generateInterviewReport = async({selfDescription, jobDescription, resume}) => {
            if (!jobDescription || !selfDescription || !resume) {
                alert("All fields are required");
                return false;
            }            

            const formData = new FormData()
            formData.append("jobDescription", jobDescription)
            formData.append("selfDescription", selfDescription)
            formData.append("resume", resume)

            try {
                setLoading(true)
                const response = await api.post("/interview", formData);
                if (response.status === 201) {
                    setReport(response.data.report);
                    navigate("/report");
                    return true;
                }
            } catch (error) {
                console.log("Error While Generating Reports", error);
                return false;
            } finally {
                setLoading(false);
            }
        }

        const getInterviewById = async(interviewId) => {
            if(!interviewId) {
                alert("InterviewId is required");
                return;
            }
            try {
                setLoading(true);
                const response = await api.get(`/report/${interviewId}`)
                setReport(response.data);
            } catch (error) {
                console.log("Error while Fething the report", error)
            } finally {
                setLoading(false)
            }
        }

        const getAllInterviewReports = async() => {
            try {
                setLoading(true);
                const response = await api.get("/reports/interview")
                setReports(response.data);
            } catch (error) {
                console.log("Error While Fething reports");
            } finally {
                setLoading(false)
            }
        }
        return (
            <InterviewContext.Provider value={{Reports, Report, getAllInterviewReports, getInterviewById, generateInterviewReport, Loading}}>
                {children}
            </InterviewContext.Provider>
        )
    }