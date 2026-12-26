import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { InterviewContext } from "../context/InterviewContext";

export const useAuth = () => {
    return useContext(AuthContext);
}

export const useInterviewReport = () => {
    return useContext(InterviewContext);
}