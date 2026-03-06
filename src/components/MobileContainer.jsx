import React from 'react';

export default function MobileContainer({ children, className = '' }) {
    return (
        <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
            <div
                className={`w-full max-w-[375px] h-[812px] max-h-[90vh] sm:max-h-screen bg-white shadow-xl overflow-y-auto sm:rounded-[30px] rounded-2xl relative flex flex-col ${className}`}
            >
                {children}
            </div>
        </div>
    );
}
