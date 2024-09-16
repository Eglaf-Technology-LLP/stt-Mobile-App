import React, { createContext, useContext, useState, useEffect } from 'react';
import { getDominUrl } from '../app/Api/LoginApi/api';


const DataContext = createContext();
export const DataProvider = ({ children }) => {
    const [frontURL, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await getDominUrl();
                console.log("result==>", result.data)
                if (result?.data?.domainName) {
                    setData(result.data.domainName);
                }
                else{
                    setData(null);
                }
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return (
        <DataContext.Provider value={{ frontURL, loading, error }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    return useContext(DataContext);
};