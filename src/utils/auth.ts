import { getServerSession, NextAuthOptions } from "next-auth";
import GoogleProvidor from "next-auth/providers/google";

export const authOptions:NextAuthOptions={
    providers:[
        GoogleProvidor({
            clientId:process.env.GOOGLE_ID as string,
            clientSecret:process.env.GOOGLE_SECRET as string,
        })
    ],
}

export const getAuthSession=()=>getServerSession(authOptions);