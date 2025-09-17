import LoginForm from "@/components/forms/LoginForm";


export default function LoginPage(){
    return(
        <main className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md space-y-6">
                <h1 className="text-2xl font-bold text-center">ورود به سیستم</h1>
                <LoginForm/>
            </div>
        </main> 
    );
}


export const metadata ={
    title:'ورود|myapp',
    description : "ورود با شماره موبایل (ایران) . مثال ساده احراز هویت سمت کلاینت",
}