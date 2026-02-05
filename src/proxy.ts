import {NextRequest,NextResponse} from "next/server";
import { userService } from "./services/user.service";
import { Roles } from "./constants/roles";

 // It is a middleware file  

export async function proxy(request: NextRequest){
    const pathname = request.nextUrl.pathname;
    let isAuthenticated = false;
    let isAdmin = false;
   
    const {data} = await userService.getSession()
    
    if(data){
        isAuthenticated = true;
        isAdmin = data.user.role === Roles.admin;
    }


    // if user not authenticated the redirect to login page
    if(!isAuthenticated){
        return NextResponse.redirect(new URL("/login",request.url))

    }

    //if admin
    if(isAdmin && pathname.startsWith("/dashboard")){
        return NextResponse.redirect(new URL("/admin-dashboard",request.url))
    }

    //if user
    if(!isAdmin && pathname.startsWith("/admin-dashboard")){
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }


    // console.log("------Session data from proxy", data);
  

    return NextResponse.next();
}

export const config ={
    matcher :[
        "/dashboard",
        "/dashboard/:path*" ,
        "/admin-dashboard",
        "/admin-dashboard/:path*"],
}