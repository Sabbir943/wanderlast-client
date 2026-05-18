import MyBookings from '@/component/MyBookings';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import React from 'react';

const MyBooking =async() => {
    const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
})
    const user=session?.user;
   
    const res=await fetch(`${process.env.NEXT_PUBLIC_URL}/bookings/${user?.id}`);
    const data=await res.json();
  
    console.log(data);
    return (
        <div>
        {
           data.map(myBooking=>(<MyBookings key={myBooking._id} myBooking={myBooking}/>))
        }
        </div>
    );
};

export default MyBooking;