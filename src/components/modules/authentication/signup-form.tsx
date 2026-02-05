"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { useForm } from "@tanstack/react-form"
import { toast, Toaster } from "sonner"
import * as z from "zod"



// ZOD schema for form validation 

const formSchema = z.object({
      name: z.string().min(1,"This field is required "),
      password: z.string().min(6,"Minimum length is 6 !"),
      email: z.email(),
})


export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {

   // google login 
     const handleGoogleLogin = async()=>{
            const data = authClient.signIn.social({
              provider:"google",
              callbackURL:"http://localhost:3000"
            })
            console.log(data);
    
    
      }


  //Next js  form Submittion with  Tanstack form  
       const form = useForm({
        defaultValues:{
            name:"",
            email:"",
            password:"",
        },
        
        validators:{
          onSubmit: formSchema,
        },

        onSubmit:async ({value}) =>{
            // console.log(value);

           const toastId =  toast.loading("Creating user")

            try {
              const {data,error} = await authClient.signUp.email(value)

              if(error){
                  toast.error(error.message, {id:toastId})
                  return 
              }

              toast.success("User Created Successfully" , {id: toastId})

            } catch (error) {

              toast.error("Something went wrong , please try again !",{id: toastId})
              
            }
        }
       }) 







  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="login-form" onSubmit={(e) => {
            e.preventDefault();
            form._handleSubmit();
        }}>

          <FieldGroup>

            {/* name */}
              <form.Field name="name" children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid

               return(
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor= {field.name}>Name</FieldLabel>
                      <Input 
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      ></Input>

                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors}></FieldError>
                      )}
                    </Field>
                  )
              }

              }></form.Field>

              {/* email */}
               <form.Field name="email" children={(field) => {

                 const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid

               return(
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor= {field.name}>Email</FieldLabel>
                      <Input 
                      type="email"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      ></Input>
                       {isInvalid && (
                        <FieldError errors={field.state.meta.errors}></FieldError>
                      )}
                    </Field>
                  )
              }

              }></form.Field>
               
               {/* password */}
               <form.Field name="password" children={(field) => {

                 const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid

               return(
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor= {field.name}>password</FieldLabel>
                      <Input 
                      type="password"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      ></Input>
                       {isInvalid && (
                        <FieldError errors={field.state.meta.errors}></FieldError>
                      )}
                    </Field>
                  )
              }

              }></form.Field>
          </FieldGroup>

           
            
        </form>
      </CardContent>
      <CardFooter className="flex flex-col  justify-end gap-4">
          <Button form="login-form" type="submit">  Register </Button>
           <Button onClick={()=> handleGoogleLogin()} variant="outline" type="button">
                  Login with Google
                </Button>
      </CardFooter>
    </Card>
  )
}
