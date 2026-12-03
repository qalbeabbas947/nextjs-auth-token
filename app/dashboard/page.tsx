"use client"

import { useState, useEffect } from "react";

export default function DashboardPage() {

    const [profile, setProfile] = useState("");

    useEffect(() => {

        const token = localStorage.getItem("token");
        if( ! token ) {
            alert("You are not logged in");
            return;
        }
        fetch( "/api/profile", {
                    headers: { "Authorization": `Bearer ${token}` },
                })
                .then( res => res.json() )
                .then( data => setProfile(data.user));
    }, []);

    return (
        <div style={{padding: 20}} >
            <h1>Dashboard</h1>
            <p>Welcome, {JSON.stringify(profile, null, 2)}!</p>
            <p>{profile?.email}</p>
        </div>
    )
}
