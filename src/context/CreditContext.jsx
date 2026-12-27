import { createContext, useState } from 'react';
import api from './../api.js';
import { useEffect } from 'react';

export const CreditContext = createContext();

export const CreditProvider = ({children}) => {
    const [Credit, setCredit] = useState("")
    const handleCredit = async() => {
        const response = await api.post("/limit/credit");
        if(response.status === 200) {
            setCredit(response.data);
        }
    }
    
    useEffect(() => {
        handleCredit();
    }, []);

    return (
        <CreditContext.Provider value={{handleCredit, Credit, setCredit}}>
            {children}
        </CreditContext.Provider>
    )
}