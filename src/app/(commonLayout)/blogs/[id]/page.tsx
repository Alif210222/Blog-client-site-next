import React from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { blogService } from '@/services/blog.service';
import { BlogPost } from '@/types';


// Generate Static Params 

export async function  generateStaticParams(){

    const {data} = await blogService.getBlogPost();
    return data?.data?.map((blog:BlogPost) => ({id: blog.id})).splice(0,3);
}






const BlogDetailsPage = async ({params} : {params: Promise<{id:string}>}) => {
           const {id} = await params;


           const {data:blog} = await blogService.getBlogById(id)

               
    return (
        // <div>
        //     {blog.title}
        // </div>
        <Card  className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>{blog.title}</CardTitle>
        <CardDescription>
          {blog.content}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          The card component supports a size prop that can be set to
          &quot;sm&quot; for a more compact appearance.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="w-full">
          Action
        </Button>
      </CardFooter>
    </Card>
    );
};

export default BlogDetailsPage;