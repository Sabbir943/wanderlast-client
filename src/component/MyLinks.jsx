'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const MyLinks = ({href,children}) => {
    const pathName=usePathname();
    const isActive=pathName==href
    return (
        <div>
            
                    <li className={`px-4 py-2 rounded-md transition-all ${
          isActive
            ? "bg-black text-white"
            : "text-gray-700 hover:text-black"
        }`}><Link href={href}>{children}</Link></li>
                   
        </div>
    );
};

export default MyLinks;