import { Button } from '@heroui/react';
import Image from 'next/image';
import React from 'react';
import { DeleteDialog } from './DeleteDialog';

const MyBookings = ({myBooking}) => {
    return (
        <div className='w-6/12 mx-auto flex gap-6 border my-5 p-4 rounded-2xl '>
            <Image
            src={myBooking.imageUrl}
            width={300}
            height={300}
            alt='my-bookings'
            />
            <div className='space-y-4'>

            <p>{myBooking.country}</p>
            <p className='text-2xl font-bold text-cyan-600'>${myBooking.priceUSD}</p>
            <DeleteDialog myBooking={myBooking}/>
            </div>
        </div>
    );
};

export default MyBookings;