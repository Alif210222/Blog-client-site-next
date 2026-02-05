import BlogCard from "@/components/modules/homepage/BlogCard";
import { Button } from "@/components/ui/button";
import { blogService } from "@/services/blog.service";
import { userService } from "@/services/user.service";
import { BlogPost } from "@/types";



export default async  function Home() {

       // call the service function 
      // const {data,error} = await userService.getSession();
       const {data} = await blogService.getBlogPost({
        isFeatured: false,
       // search:"",
      },{
        //cache: "no-store",
        revalidate : 10,
      })
       console.log(data)

 
  return (
   <div className="grid grid-cols-3 max-w-7xl mx-auto px-4 gap-3">
       {
        data?.data?.map((post:BlogPost)=>
             (<BlogCard key={post.id} post={post}></BlogCard>)
        )
       }
   </div>
  );
}
