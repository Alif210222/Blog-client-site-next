import { Search } from 'lucide-react';
import { env } from "@/env"

const API_URL = env.API_URL

// no Dynamic and no {cache: no store} : SSG => Static side generation
// {cache: no-store} : SSG => Dynamic Page
// * {next: {revalidate:10} } : ISR => Mix between static side and dynamic 

interface GetBlogsParams {
    isFeatured ?: boolean;
    search?: string;
}

interface ServiceOptions {
      cache?:RequestCache;
      revalidate?:number
}

export const blogService = {
    getBlogPost: async function(params?:GetBlogsParams,options?:ServiceOptions){
        try {
            const  url = new URL(`${API_URL}/posts`);

            if(params){
                Object.entries(params).forEach(([keyof,value]) =>{
                    if(value !== undefined && value !== null && value !== ""){
                        url.searchParams.append(keyof,value);
                    }
                })
            }

            const config : RequestInit = {}

            // 2nd perametter
            if(options?.cache){
                config.cache= options.cache
            }
            if(options?.revalidate){
                config.next = {revalidate:options.revalidate}
            }




            const res= await fetch (url.toString(), config)
            const data = await res.json()
          

            return {data: data ,error : null};
            

        } catch (error) {
            return {data: null , error :{message : " Something went wrong from blog service !"}}
            
        }

    },

    getBlogById : async function (id:string ){
        try{
            const res = await fetch (`${API_URL}/posts/${id}`);
            const data = await res.json();
            return {data: data, error:null}
        } catch (err){
            return {data:null, error:{message:"Somethings went wrong"}};
        }
    }
}