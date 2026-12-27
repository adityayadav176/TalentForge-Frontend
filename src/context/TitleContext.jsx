import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { useLocation } from 'react-router';

export const TitleContext = createContext();

export const TitleProvider = ({children}) => {
    const location = useLocation();
    const [Title, setTitle] = useState("TalentForge")

    const titles = {
        "/": "Dashboard",
        "/login": "Login",
        "/signup": "Signup",
        "/about": "About",
        "/interviewReportInput": "InterviewReportInputs",
        "/reports": "Reports",
        "/report/:reportId": "Report:id",
    }
    
    useEffect(() => {
        const currentLocation = location.pathname;
        let pageTitle = titles[currentLocation];

        if(/^\/report\/[^/]+$/.test(currentLocation)) {
            pageTitle = "Report";
        }
        
        setTitle(pageTitle || "TalentForge");

        document.title = `${pageTitle || "TalentForge"} | TalentForge`;
        console.log(currentLocation);
    }, [location.pathname])
    return (
        <TitleContext.Provider value={{Title, setTitle}}>
            {children}
        </TitleContext.Provider>
    )
}