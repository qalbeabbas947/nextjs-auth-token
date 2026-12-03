"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    async function submit_login(){
        const res = await fetch( "/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({email, password}),
        });

        const data = await res.json();

        if( data.token ) {
            localStorage.setItem( "token", data.token );
            router.push("/dashboard");
        } else {
            alert( "Invalid Login" );
        }
    }

    return (
        <div style={{padding: 20}} >
            <h1>Login Form</h1>

            <input placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
            <input placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>

            <button onClick={submit_login}>Login</button>
        </div>
    )
}