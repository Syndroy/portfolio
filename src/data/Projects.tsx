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
    title: 'Wordle',
    description:
      'A word-guessing game where players have limited attempts to guess a hidden word, receiving color-coded feedback to indicate correct letters and placements.',
    image: '/wordle.png',
    link: 'https://wordle-nine-nu.vercel.app/',
    technologies: [
      { name: 'Next.js', icon: <Nextjs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'React', icon: <React key="react" /> },
      { name: 'Vercel', icon: <Vercel key="vercel" /> },
      { name: 'Tailwind CSS', icon: <TailwindCSS key="tailwindcss" /> },
      { name: 'Shadcn UI', icon: <Shadcnui key="shadcnui" /> },
    ],
    github: 'https://github.com/Syndroy/Wordle',
    live: 'https://wordle-nine-nu.vercel.app/',
    details: true,
    projectDetailsPageSlug: '/projects/wordle',
    isWorking: true,
  },
  {
    title: 'Tic tac toe',
    description:
      'A classic two-player strategy game where players take turns marking a grid, aiming to align three symbols in a row horizontally, vertically, or diagonally.',
    image: '/tic-tac-toe.png',
    link: 'https://tic-tac-toe-vk52.vercel.app/',
    technologies: [
      { name: 'Next.js', icon: <Nextjs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Vercel', icon: <Vercel key="vercel" /> },
      { name: 'React', icon: <React key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCSS key="tailwindcss" /> },
      { name: 'Shadcn UI', icon: <Shadcnui key="shadcnui" /> },
    ],
    github: 'https://github.com/Syndroy/Tic-tac-toe',
    live: 'https://tic-tac-toe-vk52.vercel.app/',
    details: true,
    projectDetailsPageSlug: '/projects/tic-tac-toe',
    isWorking: true,
  },
];
