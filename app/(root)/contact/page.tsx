import Socials from '@/components/Socials';
import { LampContainer } from '@/components/UI/Lamp';
import { about } from '@/utils/data';
import { Link } from '@nextui-org/react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/utils/site-metadata';
import React from 'react';

export const metadata: Metadata = pageMetadata('/contact');

const Page = () => {
    return (
        <>
            <LampContainer>
                <div className='container text-center'>
                    <h1 className='text-sm md:text-lg mb-4'>Contact me at</h1>
                    <Link
                        href={`mailto:${about.details.email}`}
                        className='text-2xl md:text-4xl lg:text-7xl font-semibold text-gray-200 underline lg:mb-6'
                    >
                        {about.details.email}
                    </Link>
                    <Socials emailShow={false} />
                </div>
            </LampContainer>
        </>
    );
};

export default Page;
