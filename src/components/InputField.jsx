import React, { useState } from 'react';

export default function InputField({ label, type = 'text', required = false, value, onChange, placeholder = "", className = '' }) {
    const [focused, setFocused] = useState(false);
    const isFilled = value && value.length > 0;
    const isFloating = focused || isFilled;

    return (
        <div className={`relative w-full ${className}`}>
            <label
                className={`absolute left-3 transition-all duration-200 bg-white px-1 z-10
          ${isFloating ? '-top-2 text-[11px] text-[#6C25FF] font-semibold' : 'top-3 text-[14px] text-gray-500 pointer-events-none'}`}
            >
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                required={required}
                value={value}
                onChange={onChange}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={focused ? placeholder : ""}
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-[14px] focus:outline-none focus:border-[#6C25FF] focus:border-2 bg-transparent relative z-0"
            />
        </div>
    );
}
