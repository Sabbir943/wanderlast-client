"use client";
import { authClient } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  Separator,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";

const SignUp = () => {
    const handleGoogle=async()=>{
        await authClient.signIn.social({
      provider: "google",
  });
    }
    const onSubmit=async(e)=>{
     e.preventDefault();
     const formdata=new FormData(e.currentTarget);
     const user= Object.fromEntries(formdata.entries());
     const{data,error}=await authClient.signUp.email({
        name:user.name,
        email:user.email,
        image:user.image,
        password:user.password



     })
     if(data){
        redirect('/login')
     }
     if(error){
        alert('Invaild users')
     }
    }
  return (
    <div>
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">Wanderlust</h1>
        <p className="text-gray-500">
          This is wonderful happens to see!!
        </p>
      </div>

      <Form onSubmit={onSubmit} className="flex w-96 flex-col gap-4 mx-auto mb-10 mt-5 border p-5 rounded-2xl">
        
        {/* Name */}
        <TextField isRequired name="name" type="text">
          <Label>Name</Label>
          <Input placeholder="Enter Your Name" />
          <FieldError />
        </TextField>

        {/* Email */}
        <TextField
          isRequired
          name="email"
          type="email"
          validate={(value) => {
            if (
              !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
            ) {
              return "Please enter a valid email address";
            }
            return null;
          }}
        >
          <Label>Email</Label>
          <Input placeholder="john@example.com" />
          <FieldError />
        </TextField>

        {/* Image URL */}
        <TextField isRequired name="image" type="url">
          <Label>Image URL</Label>
          <Input placeholder="Enter image URL" />
          <FieldError />
        </TextField>

        {/* Password */}
        <TextField
          isRequired
          minLength={8}
          name="password"
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Z]/.test(value)) {
              return "Password must contain at least one uppercase letter";
            }
            if (!/[0-9]/.test(value)) {
              return "Password must contain at least one number";
            }
            return null;
          }}
        >
          <Label>Password</Label>
          <Input placeholder="Enter your password" />
          <Description>
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>
          <FieldError />
        </TextField>

        {/* Buttons */}
        <div className="text-center">
          <Button className='rounded-none w-full' type="submit" color="primary">
            
             Create Account
          </Button>

         
        </div>
        <div className="my-4">
  <Separator className="flex items-center">
    <span className="px-2 text-sm text-gray-500">Or</span>
  </Separator>
</div>
          <Button onClick={handleGoogle} variant="outline" className='rounded-none w-full' type="submit" color="primary">
            <FcGoogle />
             SignIn with google
          </Button>
      </Form>
    </div>
  );
};

export default SignUp;