'use client';

import Link from 'next/link';

import { Badge } from '@components/reusable/Badge';
import { Carousel } from '@components/reusable/Carousel';
import Collapse from '@components/reusable/Collapse';
import { FadeSection } from '@components/reusable/Fade';
import Icons from '@components/reusable/Icons';
import { siteConfig } from '@constants/site';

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
    content:
      '\r\n## Overview\r\n\r\nIn this project, I focused on automating the often tedious design handover process. The goal was to create a pipeline that converts Figma designs directly into clean, production-ready code. By integrating design tokens, component libraries, and automated workflows, this solution significantly reduced the time spent on translating design assets into code, while maintaining design consistency across the product.\r\n\r\n## Key Features\r\n\r\n- **Figma Plugin Integration**: Developed a custom Figma plugin that extracts design tokens such as colors, typography, and spacing values, and exports them in a format compatible with our codebase.\r\n- **Code Generation**: Integrated an automated process that translates Figma components into React code using a combination of design tokens and pre-built component templates. This allowed developers to focus more on logic and less on repetitive UI coding.\r\n- **Continuous Sync**: Established a CI/CD pipeline that continuously synchronizes design changes from Figma to the codebase, ensuring design updates are reflected instantly without manual intervention.\r\n- **Scalable Design System**: Leveraged a design system that remains the single source of truth for both designers and developers, making it easy to maintain consistency even as the product evolves.\r\n\r\n## Technologies Used\r\n\r\n- **Figma API**: For extracting design tokens and component data directly from the Figma designs.\r\n- **React and Next.js**: For building the front-end codebase with clean, reusable components.\r\n- **Styled-Components**: For managing styles dynamically using design tokens.\r\n- **GitHub Actions**: For automating the pipeline and syncing design changes to the repository.\r\n\r\n## Challenges and Learnings\r\n\r\nOne of the biggest challenges was ensuring that the generated code was clean and maintainable. This involved setting up intelligent mapping between Figma components and React code structures, as well as managing edge cases like responsive design and conditional rendering. Additionally, the continuous synchronization required a robust error-handling system to prevent conflicts during development.\r\n\r\n## Outcome\r\n\r\nThe automated Figma to code pipeline has streamlined the handoff process, cutting down design-to-development time by 40%. Designers now have more confidence that their designs will be accurately translated into code, and developers can focus on more complex logic and feature development. This project has proven the value of automation in bridging the gap between design and development.\r\n\r\n---\r\n\r\nThis project demonstrates your ability to leverage automation and streamline workflows, which is highly relevant for design engineering portfolios focused on efficiency and innovation.'
  }
];

export default function Home() {
  return (
    <>
      <FadeSection className="container relative flex items-center justify-center">
        {/* page header */}
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-y-6 py-8">
          {/* page header heading */}
          <h1 className="text-center text-3xl font-bold leading-tight tracking-tighter md:text-6xl lg:leading-[1.1]">What is Lorem Ipsum?</h1>
          {/* page header description */}
          <p className="max-w-[750px] text-center text-lg sm:text-xl">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s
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
            <Badge>Promo Spesial</Badge>
          </div>
          <div className="flex flex-col gap-y-20">
            {projects.map(project => {
              return (
                //project card
                <div key={project.slug} className="flex flex-col gap-y-5">
                  <Carousel sizes="(max-width: 960px) 100vw, 960px" items={project.metadata.images.map(image => ({ slide: image, alt: project.metadata.title }))} />
                  <div className="flex flex-row">
                    <div className="bg-amber-500 flex-1 text-2xl">{project.metadata.title}</div>
                    <div className="bg-amber-800 flex-2/6">{project.metadata.summary}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </FadeSection>
    </>
  );
}
