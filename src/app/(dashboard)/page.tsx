'use client';

import Link from 'next/link';

import { Badge } from '@components/reusable/Badge';
import { Carousel } from '@components/reusable/Carousel';
import Collapse from '@components/reusable/Collapse';
import { FadeSection } from '@components/reusable/Fade';
import Icons from '@components/reusable/Icons';
import { siteConfig } from '@constants/site';
import { useApp } from '@contexts/AppContext';

const projects = [
  {
    metadata: {
      title: 'Once UI: Open-source design system',
      publishedAt: '2024-04-08',
      summary: '',
      image: '',
      images: ['/assets/images/projects/project-01/cover-04.jpg', '/assets/images/projects/project-01/cover-03.jpg'],
      tag: [],
      team: [],
      link: ''
    },
    slug: 'simple-portfolio-builder',
    content: ''
  },
  {
    metadata: {
      title: 'Automating Design Handovers with a Figma to Code Pipeline',
      publishedAt: '2024-04-01',
      summary: 'Explore the enduring debate between using spaces and tabs for code indentation, and why this choice matters more than you might think.',
      image: '',
      images: ['/assets/images/projects/project-01/cover-02.jpg', '/assets/images/projects/project-01/image-03.jpg'],
      tag: [],
      team: [
        {
          name: 'John Doe',
          role: 'Software Engineer',
          avatar: '/images/avatar.jpg',
          linkedIn: 'https://www.linkedin.com/company/once-ui/'
        }
      ],
      link: 'https://once-ui.com/'
    },
    slug: 'automate-design-handovers-with-a-figma-to-code-pipeline',
    content: ''
  }
];

export default function Home() {
  const { message } = useApp();

  const showMessages = () => {
    message.success('Operation completed successfully!');
    setTimeout(() => message.info('Here is some information'), 500);
    setTimeout(() => message.warning('Please be careful!'), 1000);
    setTimeout(() => message.error('Something went wrong'), 1500);
    setTimeout(() => message.loading('Loading data...', { duration: 0 }), 2000);
  };

  return (
    <>
      <FadeSection className="container relative flex items-center justify-center">
        {/* page header */}
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-y-6 py-8">
          {/* Message quick demo */}
          <div className="w-full p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg">
            <h3 className="text-lg font-semibold mb-4 text-zinc-800 dark:text-zinc-200">Message Demo</h3>

            <div className="flex flex-wrap gap-2 mb-4">
              <button onClick={() => message.success('Success!')} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
                Success
              </button>
              <button onClick={() => message.error('Error!')} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                Error
              </button>
              <button onClick={() => message.info('Info!')} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Info
              </button>
              <button onClick={() => message.warning('Warning!')} className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                Warning
              </button>
              <button onClick={() => message.loading('Loading...', { duration: 5000 })} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
                Loading
              </button>
              <button onClick={showMessages} className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600">
                Show All
              </button>
              <button onClick={() => message.info("Persisted message — won't auto-close", { persist: true })} className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600">
                Persist
              </button>
              <button onClick={() => message.info('Bottom-right!', { position: 'bottom-right' })} className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600">
                Bottom-right
              </button>
              <button onClick={() => message.destroy()} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                Clear All
              </button>
            </div>
          </div>

          <h1 className="text-center text-3xl font-bold leading-tight tracking-tighter md:text-6xl lg:leading-[1.1]">What is Lorem Ipsum?</h1>
          <p className="max-w-[750px] text-center text-lg sm:text-xl">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s
          </p>

          <div className="flex w-full items-center justify-center gap-x-4 py-4 md:pb-10">
            <Link href="/docs" className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors">
              See Docs
            </Link>
            <Link
              href={siteConfig.links.github}
              target="_blank"
              className="inline-flex h-9 items-center justify-center gap-x-1 whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors"
            >
              <Icons type="gitHub" className="h-4 w-4" />
              GitHub
            </Link>
          </div>

          <div className="flex flex-col">
            <Collapse>
              <Collapse.Panel header="Header Panel 1">
                <div className="h-[200px] bg-red-300">Panel 1</div>
              </Collapse.Panel>
              <Collapse.Panel header="Header Panel 2">
                <div className="h-[200px] bg-red-300">Panel 2</div>
              </Collapse.Panel>
            </Collapse>
            <Badge>Promo Spesial</Badge>
          </div>

          <div className="flex flex-col gap-y-20">
            {projects.map(project => (
              <div key={project.slug} className="flex flex-col gap-y-5">
                <Carousel sizes="(max-width: 960px) 100vw, 960px" items={project.metadata.images.map(image => ({ slide: image, alt: project.metadata.title }))} />
                <div className="flex flex-row">
                  <div className="bg-amber-500 flex-1 text-2xl">{project.metadata.title}</div>
                  <div className="bg-amber-800 flex-2/6">{project.metadata.summary}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeSection>
    </>
  );
}
