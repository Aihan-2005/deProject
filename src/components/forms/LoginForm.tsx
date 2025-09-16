'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormMessage, FormControl } from "@/components/ui/form";

import { validateIranianPhone } from "@/lib/validation";
import { setUser } from "@/lib/storage";
import type { User } from "@/types/user";

const loginSchema = z.object({
    phone: z.string().refine((val)=>valideIranianPhone(val),{
        message:"شماره موبایل معتبر وارد کنید (09xxxxxxxxx / +989xxxxxxxxx / 00989xxxxxxxxx)",
    }),
});


type LoginSchema = z.infer<typeof  loginSchema>;


export default function LoginForm(){
    const router = useRouter();
    const [loading,setLoading] = useState(false);


    const form = useForm<LoginSchema>({
        resolver : zodResolver(loginSchema),
        defaultValues :{phone:''},
    });

    const onSubmit = async (data :LoginSchema)=>{
        try{
            setLoading(true);


            const res =  await fetch("https://randomuser.me/api/?results=1&nat=us");
            const json = await res.json();
            const result = json.results[0];


            const user:User={
                name:`${result.name.first} ${result.name.last}`,
                email:result.email,
                picture:result.picture.large,
            };

            setUser(user);

            router.push('/dashboard');
        }catch(err){
            console.error('Login error :',err);
        }finally{
            setLoading(false);
        }
    };

    return(
        <div className="w-full max-w-sm mx-auto">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField  
                        control={form.control}
                        name='phone'
                        render={({field }) =>(
                            <FormItem>
                                <FormLabel>شماره موبایل</FormLabel>
                                <FormControl>
                                <input
                                    placeholder="09916393684مثلا"
                                    {...field}
                                    disabled={loading}
                                    />
                            </FormControl>
                             <FormMessage />
                             </FormItem>
                        )}
                        />

                        <Button
                            type='submit'
                            className='w-full'
                            disabled={loading}
                            >
                                {loading?"درحال ورود...":"ورود"}
                            </Button>
                </form>
            </Form>
        </div>
    );
}