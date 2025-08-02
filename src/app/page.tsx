'use client';

import Link from 'next/link';

import Collapse from '@components/reusable/Collapse';
import Icons from '@components/reusable/Icons';
import { siteConfig } from '@constants/site';

export default function Home() {
  return (
    <main className="container relative flex items-center justify-center">
      {/* page header */}
      <div className="mx-auto flex max-w-[920px] flex-col items-center gap-y-6 py-8">
        {/* page header heading */}
        <h1 className="text-center text-3xl font-bold leading-tight tracking-tighter md:text-6xl lg:leading-[1.1]">
          What is Lorem Ipsum?
        </h1>
        {/* page header description */}
        <p className="max-w-[750px] text-center text-lg sm:text-xl">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
          industry&apos;s standard dummy text ever since the 1500s
        </p>
        {/* page actions */}
        <div className="flex w-full items-center justify-center gap-x-4 py-4 md:pb-10">
          <Link
            href="/docs"
            className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            See Docs
          </Link>
          <Link
            href={siteConfig.links.github}
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-x-1 whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            <Icons type="gitHub" className="h-4 w-4 " />
            GitHub
          </Link>
        </div>
        <div className="flex flex-col">
          <Collapse>
            <Collapse.Panel header="Header Panle 1">
              <div className="h-[200px] bg-red-300">Panel 1</div>
            </Collapse.Panel>
            <Collapse.Panel header="Header Panle 1">
              <div className="h-[200px] bg-red-300">Panel 2</div>
            </Collapse.Panel>
          </Collapse>
        </div>
      </div>
    </main>
  );
}
