'use client'
import Image from 'next/image';

import React from 'react';

import MyLinks from './MyLinks';
import { authClient } from '@/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import { useRouter } from 'next/navigation';

const NavBar = () => {
    const router=useRouter();
    const {
        data: session,

    } = authClient.useSession()
    const user = session?.user

const handleSignOut=async()=>{
    await authClient.signOut();
    router.push('/');
    alert('sucessfully logout')

}
    return (
        <div>
            <nav className='flex justify-between items-center w-10/12 mx-auto my-5 font-bold'>
                <ul className='flex gap-3 '>
                    <MyLinks href={'/'}>Home</MyLinks>
                    <MyLinks href={'/destination'}>Destinations</MyLinks>
                    <MyLinks href={'/my-booking'}>My Bookings</MyLinks>
                    <MyLinks href={'/add-destination'}>Add Destination</MyLinks>
                </ul>
                <div>
                    <Image
                        src={'/assets/Wanderlast.png'}
                        height={200}
                        width={200}
                        alt='logo-png'
                    />
                </div>
                <ul className='flex   gap-6 '>
                    <div className='flex items-center' >

                        <MyLinks href={'/profile'}> Profile</MyLinks>

                    </div>
                    {user ? <>
                        <Avatar>
        <Avatar.Image alt="John Doe" src={user?.image} referrerPolicy='no-referrer' />
        <Avatar.Fallback>{user?.name.charAt(0)}</Avatar.Fallback>
      </Avatar>
       <Button onClick={handleSignOut} className='rounded-none' variant='danger'>LogOut</Button>
                    </> :
                        <>
                            <MyLinks href={'/login'}>Login</MyLinks>
                            <MyLinks href={'/signup'}>signUp</MyLinks>
                        </>

                    }



                </ul>
            </nav>
        </div>
    );
};

export default NavBar;