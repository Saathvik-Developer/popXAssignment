import React from 'react';

export default function Button({
    children,
    variant = 'primary',
    className = '',
    disabled = false,
    ...props
}) {
    const baseStyle = "w-full py-3.5 rounded-lg text-[15px] font-semibold text-center transition-all duration-200 ease-in-out";

    const variants = {
        primary: "bg-[#6C25FF] text-white hover:bg-opacity-90 shadow-md",
        secondary: "bg-[#cebdfa] text-black hover:bg-opacity-80 transition hover:shadow-sm",
        disabled: "bg-[#cbcbcb] text-white/70 cursor-not-allowed"
    };

    const currentVariant = disabled ? variants.disabled : variants[variant] || variants.primary;

    return (
        <button
            className={`${baseStyle} ${currentVariant} ${className}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
