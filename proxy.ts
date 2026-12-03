import { NextRequest, NextResponse } from "next/server";

export async function proxy( request: NextRequest ) {
    const auth = request.cookies.get("auth")?.value;

    if( !auth && request.nextUrl.pathname.startsWith("/dashboard") ) {
        NextResponse.redirect( new URL( "/login", request.url ) );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*"],
}