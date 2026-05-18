import { Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaExternalLinkAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { SlCalender } from "react-icons/sl";

const DestinationCard = ({item}) => {
    
    return (
        <div>
        
        <div className='border p-5 rounded-2xl space-y-3 '>
           
            <Image
            src={item.imageUrl}
            width={300}
            height={300}
            alt='mountain-images'
            className='mx-auto rounded-2xl'
            />
            <h2 className='flex items-center gap-2'><FaMapMarkerAlt />{item.country}</h2>
            <div className='flex justify-between items-center font-bold'>
                <p >{item.destinationName}</p>
                <p>${item.priceUSD}</p>
            </div>
            <p className='flex items-center gap-2 font-bold'><SlCalender />{item.duration}</p>
            <div className='text-center'>
                  <Link href={`/destination/${item._id}`}><Button className='text-cyan-400' variant='ghost'>Book Now <FaExternalLinkAlt /></Button></Link>
            </div>
          
            
        </div>
        </div>
    );
};

export default DestinationCard;