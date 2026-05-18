"use client";
import { authClient } from "@/lib/auth-client";
import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import { redirect } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
const LoginPage = () => {
    const handleGoogle=async()=>{
            await authClient.signIn.social({
          provider: "google",
      });
        }
    const onSubmit=async(e)=>{

      e.preventDefault();
      const formdata=new FormData(e.currentTarget);
      const user=Object.fromEntries(formdata.entries());
      const { data, error } = await authClient.signIn.email({
        
        email:user.email,
       
        password:user.password
      })
      if(data){
        redirect('/')
      }
      if(error){
        alert('invaild user')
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

           <Form className="flex w-96 flex-col gap-4  mx-auto mb-10 mt-5 border p-5 rounded-2xl" onSubmit={onSubmit}>
      <TextField
        isRequired
        name="email"
        type="email"
        validate={(value) => {
          if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Please enter a valid email address";
          }
          return null;
        }}
      >
        <Label>Email</Label>
        <Input placeholder="john@example.com" />
        <FieldError />
      </TextField>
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
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
      </TextField>
      <div className="flex gap-2">
        <Button type="submit">
          <Check />
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
       <Button onClick={handleGoogle} variant="outline" className='rounded-none w-full' type="submit" color="primary">
                  <FcGoogle />
                   SignIn with google
                </Button>
    </Form>

        </div>
    );
};

export default LoginPage;