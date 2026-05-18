'use client'
import { authClient } from "@/lib/auth-client";
import { CircleDollar } from "@gravity-ui/icons";
import { Button, Card, CardDescription, DateField, Label, Link } from "@heroui/react";
import { redirect } from "next/navigation";

import { useState } from "react";
import toast from "react-hot-toast";

const BookingCard = ({ data }) => {
  const{category,_id,country,destinationName,priceUSD,imageUrl}=data;

  const [value, setValue] = useState(null);
  const date = new Date(value);
  const { data: session } = authClient.useSession();
  const user = session?.user;
 console.log(data);
  const handleBooking=async()=>{
    const bookingData={
      userName:user?.name,
      userId:user?.id,
      userImage:user?.image,
      userEmail:user?.email,
      destinationId:_id,
      category,
      country,
      destinationName,
      priceUSD,
      date,
      imageUrl


   

    }
    const{data:tokenData}=await authClient.token();
     
    const res=await fetch(`${process.env.NEXT_PUBLIC_URL}/bookings`,{
      method:'POST',
      headers:{
        'content-type':'application/json',
         authorization: `Bearer ${tokenData?.token}`
      },
      body:JSON.stringify(bookingData)
    })
    const data=await res.json();
    toast.success('Booking sucessfully!')
    redirect('/destination');
    
    
     
  }


  return (
    <Card className="w-[400px]">
      <CircleDollar aria-label="Dollar sign icon" className="text-primary size-6" role="img" />
      <Card.Header className="space-y-3">
        <Card.Title>Starting form</Card.Title>
        <Card.Title className="text-4xl font-bold text-cyan-400 ">${data.priceUSD}</Card.Title>
        <DateField onChange={setValue} className="w-[256px]" name="date">
          <Label>Date</Label>
          <DateField.Group>
            <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
          </DateField.Group>
        </DateField>
        <CardDescription>{data.description}</CardDescription>

      </Card.Header>
      <Card.Footer>
        <Button onClick={handleBooking}>
         
          Book Now
          <Link.Icon aria-hidden="true" />
      
        </Button>
        
      </Card.Footer>
    </Card>
  );
};

export default BookingCard;