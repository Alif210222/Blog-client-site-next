"use client"

import { getBlogs } from "@/actions/blog.actions";
import { useEffect, useState } from "react";

// export const dynamic = "force-dynamic";

export default function AboutPage() {
      const [data,setData] = useState();
      const [error,setError] = useState<{message : string} | null >(null);

    //   await new Promise((resolve) => setTimeout(resolve,4000))
    //   throw new Error ("Something went wrong");

    useEffect(()=>{
        (async () => {
            const {data,error} = await getBlogs();

          setData(data);
          setError(error);
        } ) ();
    },[])


    return (
        <div>
            <h1>This is about component !</h1>
        </div>
    );
};

// export default AboutPage;