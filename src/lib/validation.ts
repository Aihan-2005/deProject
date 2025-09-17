

export function validateIranianPhone(phone:string):boolean{
    const patterns = [
        /^09\d{9}$/,      
        /^\+989\d{9}$/,   
        /^00989\d{9}$/    
    ];
    return patterns.some(pattern=>pattern.test(phone));
}