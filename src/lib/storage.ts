import type {User} from "@/types/user";


const USER_KEY =  'user';

export function setUser(user:User){
    if(typeof  window !== 'undefined'){
        localStorage.setItem(USER_KEY,JSON.stringify(user));
    }
}

export function getUser():User|null{
    if(typeof  window !== 'undefined'){
        const data = localStorage.getItem(USER_KEY);

        try{
            return data ? (JSON.parse(data) as User):null;
        }catch(err){
            console.log('Error parsing user from localStorage',err);

            return null;
        }
    }
    return null;
}

export function clearUser(){
    if(typeof window !== 'undefined'){
        localStorage.removeItem(USER_KEY);
    }
}