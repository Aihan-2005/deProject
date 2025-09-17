'use client';

import { useTheme } from "next-themes";
import { useEffect,useState } from "react";

interface ThemeWrapperProps{
    children:React.ReactNode;
}

export default function ThemeWrapper({children}:ThemeWrapperProps){
    const {resolvedTheme } = useTheme();
    const [mounted,setMounted] = useState(false);

    useEffect(()=>setMounted(true),[]);
    if(!mounted) return null;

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