'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {getUser} from '@/lib/storage';


export function useAuth(){
    const router = useRouter();


    useEffect(()=>{
        const user = getuser();
        if (!user){
            router.replace('/login');
        }
    },[router]);
}