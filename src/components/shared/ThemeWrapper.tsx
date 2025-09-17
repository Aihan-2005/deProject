'use client';

import { useTheme } from "next-themes";

interface ThemeWrapperProps{
    children:React.ReactNode;
}

export default function ThemeWrapper({children}:ThemeWrapperProps){
    const {resolvedTheme } = useTheme();

    return(
        <div className={`min-h-screen flex flex-col ${
            resolvedTheme === 'dark'
            ? 'bg-gray-900 text-gray-100'
            : 'bg-gray-50 text-gray-900'
        }`}>
            {children}
        </div>
    );
}