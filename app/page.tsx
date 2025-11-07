'use client';

import Link from 'next/link';
import NourishLogo from '@/components/NourishLogo';
import ContinueButton from '@/components/ContinueButton';

export default function Home() {
  return (
    <main className="mx-auto flex flex-col items-center">
      <form className="flex min-h-dvh w-full flex-col items-center px-4">
        <div className="sm:max-md:px-4">
          <div className="relative aspect-[1.63/1] w-full overflow-hidden rounded-xl sm:aspect-[2/1] md:fixed md:left-0 md:top-0 md:h-full md:w-[calc(40%+96px)] md:rounded-none mt-2 sm:mt-4 md:mt-0">
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 md:left-6 z-10">
              <NourishLogo />
            </div>
            
            {/* Hero Image - Using placeholder, replace with actual image */}
            <div className="w-full h-full bg-gradient-to-br from-orange-200 to-orange-400 flex items-center justify-center">
              <span className="text-white text-sm">Hero Image</span>
            </div>
          </div>

          <div className="bg-white-neutral md:tall:py-24 flex justify-center md:absolute md:right-0 md:top-0 md:min-h-full md:w-3/5 md:rounded-tl-[64px] md:px-12 md:pb-12 md:pt-24 lg:justify-start lg:px-24">
            <div className="flex max-w-full flex-col justify-between lg:w-[680px]">
              <div className="flex-1"></div>
              
              <div>
                <h1 className="font-tobias text-3.5xl mb-4 mt-8 tracking-tight sm:mb-6 sm:text-5xl md:mb-8 md:mt-0 lg:text-6xl">
                  Your first step toward a healthier, longer life.
                </h1>
                
                <div className="mb-8 whitespace-pre-line text-lg sm:text-xl md:mb-10">
                  <p>
                    Over the next few minutes, we&apos;ll help you find the right dietitian for your needs, 
                    lifestyle, and goals. We&apos;ll also make sure you&apos;re eligible to pay $0 out of pocket!
                  </p>
                </div>
                
                <Link href="/1">
                  <ContinueButton type="button">
                    Let&apos;s go
                  </ContinueButton>
                </Link>
              </div>

              <div className="mt-10 flex flex-1 sm:mt-24 md:mt-0 md:items-end">
                <div className="flex items-center">
                  <div className="size-12 sm:size-16 rounded-full bg-neutral-200 mr-[-8px] z-[2]" />
                  <div className="size-12 sm:size-16 rounded-full bg-neutral-300 mr-[-8px] z-[1]" />
                  <div className="size-12 sm:size-16 rounded-full bg-neutral-400 z-0" />
                  <p className="font-mediumbold ml-3 text-xs sm:ml-4 sm:text-sm">
                    Join thousands improving their lives with the help of a Registered Dietitian
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}

