/* import { NextResponse } from "next/server";

export function middleware(request) {
  console.log(request);
  return NextResponse.redirect(new URL("/about", request.url));
} */

import { auth } from "./app/_lib/auth";
//auth act as middleware func
export const middleware = auth;
//this middleware only runs in account page
//once user hit this route the callback func. get called in auth
//in matcher put the routes that u want only the sign in user to go into
export const config = {
  matcher: ["/account"],
};
