import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext();

export const Tabs = ({ children, defaultValue, className = '' }) => {
    const [activeTab, setActiveTab] = useState(defaultValue);
    
    return (
        <TabsContext.Provider value={{ activeTab, setActiveTab }}>
            <div className={className}>{children}</div>
        </TabsContext.Provider>
    );
};

export const TabsList = ({ children, className = '' }) => {
    return (
        <div className={`inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 ${className}`}>
            {children}
        </div>
    );
};

export const TabsTrigger = ({ children, value, className = '' }) => {
    const { activeTab, setActiveTab } = useContext(TabsContext);
    const isActive = activeTab === value;
    
    return (
        <button
            className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${
                isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            } ${className}`}
            onClick={() => setActiveTab(value)}
        >
            {children}
        </button>
    );
};

export const TabsContent = ({ children, value, className = '' }) => {
    const { activeTab } = useContext(TabsContext);
    
    if (activeTab !== value) return null;
    
    return <div className={`mt-2 ${className}`}>{children}</div>;
};
