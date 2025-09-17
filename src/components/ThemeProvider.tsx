'use client';

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <NextThemeProvider
      attribute="class"      
      defaultTheme="system"  
      enableSystem={true}    
    >
      {children}
    </NextThemeProvider>
  );
}
