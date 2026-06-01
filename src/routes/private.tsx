import { type ReactNode, useEffect, useState } from 'react'
import { auth } from '../services/firebaseConection'
import { onAuthStateChanged } from 'firebase/auth'
import { Navigate } from 'react-router'



interface PriveteProps {
    children: ReactNode
}

export function Private({ children }: PriveteProps): any {
    const [loading, setLoading] = useState(true);
    const [signed, setSignet] = useState(false)
    useEffect(() => {
        const unsub =onAuthStateChanged(auth,(user) => {
            if (user){
               const userData = {
                uid: user?.uid,
                email: user?.email,

               }
               localStorage.setItem("@reactlinks", JSON.stringify(userData))
               setLoading(false);
               setSignet(true);


            }else{
                 setLoading(false);
                   setSignet(false);
            }
        })
        return ()=>
        {
            unsub();
        }
    }, [])
    if(loading){
        return <div></div>
    }
     if(!signed){
        return <Navigate to="/login"/>
    }
    return children;
}