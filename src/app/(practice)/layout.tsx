
import Link from 'next/link';
import React, { Children } from 'react';

const PractiCeLayout = ({children,marketingSlot,salesSlot}
    :
   {children:React.ReactNode,
    marketing:React.ReactNode,
    sales:React.ReactNode
    }) => {
    return (
        <div>
            <nav className='flex gap-10 m-8'>
                <Link className='hover:underline' href='/development'>Development</Link>
                <Link className='hover:underline' href='/marketing'>Marketing</Link>
                <Link className='hover:underline' href='/marketing/settings'>Settings</Link>
                <Link className='hover:underline' href='/sales'>Sales</Link>
            </nav>
            <div className='flex'>
                {marketingSlot}
                {salesSlot}
            </div>

            {children}
        </div>
    );
};

export default PractiCeLayout;