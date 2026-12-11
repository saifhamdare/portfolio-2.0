import Socials from '@/components/Socials';
import { HeroHighlight, Highlight } from '@/components/UI/HeroHighlight';
import { about } from '@/utils/data';
import { Button, Image, Link } from '@nextui-org/react';
import { ChevronRight, DownloadIcon } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/utils/site-metadata';

export const metadata: Metadata = pageMetadata('/');

export default function Home() {
    return (
        <>
            <HeroHighlight className='px-6'>
                <div className='grid lg:grid-cols-2 gap-8 lg:gap-0 items-center'>
                    <div className='justify-self-center'>
                        <Image
                            src='/small1.png'
                            alt={about.name}
                            className='opacity-100 rounded-full bg-slate-300 dark:bg-slate-900 dark:to-purple-500 w-[200px] md:w-[300px] lg:w-[400px]'
                        />
                    </div>
                    <div className='z-10 text-2xl px-4 md:text-4xl lg:text-5xl font-bold text-neutral-700 dark:text-white max-w-4xl leading-relaxed lg:leading-snug text-center lg:text-left mx-auto '>
                        <h1 className='text-4xl md:text-5xl lg:text-8xl mb-4'>
                            I'm {about.name}
                        </h1>
                        <div>
                            <Highlight className='text-black dark:text-white block'>
                                {about.position}
                            </Highlight>
                        </div>
                        <Button
                            variant='solid'
                            color='secondary'
                            size='sm'
                            className='mt-16 inline-flex md:hidden'
                            as={Link}
                            href='/Saif_Hamdare_Frontend_3YOE.pdf'
                            download={'saif_resume'}
                        >
                            Download Resume <DownloadIcon size={18} />
                        </Button>
                        <Button
                            variant='solid'
                            color='secondary'
                            size='lg'
                            className='mt-16 hidden md:inline-flex'
                            as={Link}
                            href='/Saif_Hamdare_Frontend_3YOE.pdf'
                            download={'saif_resume'}
                        >
                            Download Resume <DownloadIcon size={18} />
                        </Button>
                        <Button
                            variant='faded'
                            color='secondary'
                            size='sm'
                            className='mt-16 inline-flex md:hidden ml-2'
                            as={Link}
                            href='/about'
                        >
                            Know More <ChevronRight size={18} />
                        </Button>
                        <Button
                            variant='faded'
                            color='secondary'
                            size='lg'
                            className='mt-16 hidden md:inline-flex ml-2'
                            as={Link}
                            href='/about'
                        >
                            Know More <ChevronRight size={18} />
                        </Button>
                        <Socials />
                    </div>
                </div>
            </HeroHighlight>
        </>
    );
}
