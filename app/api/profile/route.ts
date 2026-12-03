import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function GET( request: Request) {
    const token = request.headers.get("Authorization")?.split(" ")[1];
    console.log("Token from request:", token);
    if( !token ) {
        return NextResponse.json({
            message: "No token provided"
        },{
            status: 401
        });
    }

    try {

        const user = verifyToken(token);
        return NextResponse.json({
            message: "Protected Data",
            user: user
        });
    } catch( error ) {
        return NextResponse.json({
            message: "Invalid token",
            error: error instanceof Error ? error.message : String(error)
        },{
            status: 401
        });
    }
}