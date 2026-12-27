import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { InterviewContext } from "../context/InterviewContext";
import { TitleContext } from "../context/TitleContext";

export const useAuth = () => {
    return useContext(AuthContext);
}

export const useInterviewReport = () => {
    return useContext(InterviewContext);
}

export const useTitle = () => {
    return useContext(TitleContext);
}