import DestinationCard from '@/component/DestinationCard';
import React from 'react';

const DestinationPage =async() => {
    const res=await fetch(`${process.env.NEXT_PUBLIC_URL}/destination`)
    const data=await res.json();
    console.log(data);

    return (
        <div className='max-w-10/12 mx-auto'>
          <h1 className='my-5 text-2xl font-bold'>All Destination Expands</h1>
        <div className='grid grid-cols-4 gap-5  my-5'>
            {
                data.map(item=><DestinationCard key={item._id} item={item}/>)
            }
        </div>
        </div>
    );
};

export default DestinationPage;