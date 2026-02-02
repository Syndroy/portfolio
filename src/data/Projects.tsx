import { Expressjs } from '@/components/TechStack/express';
import { Nextjs } from '@/components/TechStack/nextjs';
import { React } from '@/components/TechStack/react';
import { TypeScript } from '@/components/TechStack/typescript';
import { Vercel } from '@/components/TechStack/vercel';
import { TailwindCSS } from '@/components/TechStack/tailwind';
import {Nodejs} from '@/components/TechStack/nodejs';
import { MongoDB } from '@/components/TechStack/mongo';
import {Astro} from '@/components/TechStack/astro';
import { Prisma } from '@/components/TechStack/prisma';
import { PostgreSQL } from '@/components/TechStack/postgres';
import { Shadcnui } from '@/components/TechStack/shadcn';

interface Project {
  title: string;
  description: string;
  image: string;
  video?: string;
  link: string;
  technologies: { name: string; icon: React.ReactNode }[];
  github?: string;
  live: string;
  details: boolean;
  projectDetailsPageSlug: string;
  isWorking: boolean;
}

export const projects: Project[] = [
  {
    title: 'NotesBuddy',
    description:
      'A comprehensive study platform with notes, flashcards, quizzes, AI chatbot, and interactive learning tools',
    image: '/home.png',
    video: 'https://ik.imagekit.io/hokb3mrdr/notesbuddy.mp4?tr=orig',
    link: 'https://notesbuddy.in',
    technologies: [
      { name: 'Next.js', icon: <Nextjs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'React', icon: <React key="react" /> },
      { name: 'Vercel', icon: <Vercel key="vercel" /> },
      { name: 'Tailwind CSS', icon: <TailwindCSS key="tailwindcss" /> },
      { name: 'Prisma', icon:<Prisma  className="size-6" key="prisma"/>},
      { name: 'Shadcn UI', icon: <Shadcnui key="shadcnui" /> },
    ],
    github: 'https://github.com/ramxcodes/notesbuddy',
    live: 'https://notesbuddy.in',
    details: true,
    projectDetailsPageSlug: '/projects/notesbuddy',
    isWorking: true,
  },
  {
    title: 'Appwrite MCP Server',
    description:
      'Model Context Protocol server for seamless Appwrite database operations with 7 powerful tools and 99.9% success rate',
    image: '/home.png',
    video: 'https://ik.imagekit.io/hokb3mrdr/appwrite.mp4',
    link: 'https://mcp.ramx.in/',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Nodejs', icon: <Nodejs key="nodejs" /> },
      { name: 'Vercel', icon: <Vercel key="vercel" /> },
    ],
    github: 'https://github.com/ramxcodes/mcp-server',
    live: 'https://mcp.ramx.in/',
    details: true,
    projectDetailsPageSlug: '/projects/appwrite-mcp-server',
    isWorking: true,
  },
];
