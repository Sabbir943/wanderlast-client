"use client";

import { authClient } from "@/lib/auth-client";
import {AlertDialog, Button} from "@heroui/react";
import { redirect} from "next/navigation";

import { FaTrash } from "react-icons/fa";

export  function DeleteModal ({data}) {
    

const handleDelete=async()=>{
  const{data:tokenData}=await authClient.token();
    const res=await fetch(`${process.env.NEXT_PUBLIC_URL}/destination/${data._id}`,{
        method:"DELETE",
        headers:{
          'content-type':"application/json",
           authorization: `Bearer ${tokenData?.token}`
        }
       
    });
    const data=await res.json();
    redirect('/destination');
   

}
  return (
    <AlertDialog>
      <Button  variant="danger"><FaTrash/> Delete</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{data.destinationName}</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={handleDelete} slot="close" variant="danger">
                Delete 
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
