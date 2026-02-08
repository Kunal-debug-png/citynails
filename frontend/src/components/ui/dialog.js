import React from 'react';

export const Dialog = ({ children, open, onOpenChange }) => {
    return (
        <div>
            {React.Children.map(children, child => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child, { open, onOpenChange });
                }
                return child;
            })}
        </div>
    );
};

export const DialogTrigger = ({ children, open, onOpenChange }) => {
    return (
        <div onClick={() => onOpenChange && onOpenChange(true)}>
            {children}
        </div>
    );
};

export const DialogContent = ({ children, open, onOpenChange }) => {
    if (!open) return null;
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange && onOpenChange(false)} />
            <div className="relative bg-white rounded-lg shadow-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto z-50">
                {children}
            </div>
        </div>
    );
};

export const DialogHeader = ({ children, className = '' }) => {
    return <div className={`mb-4 ${className}`}>{children}</div>;
};

export const DialogTitle = ({ children, className = '' }) => {
    return <h2 className={`text-2xl font-semibold ${className}`}>{children}</h2>;
};
