import Container from "../common/Container";
import { Astro } from "../TechStack/astro";
import { DrizzleORM } from "../TechStack/drizzle";
import { Expressjs } from "../TechStack/express";
import { Nextjs } from "../TechStack/nextjs";
import { Nodejs } from "../TechStack/nodejs";
import { TailwindCSS } from "../TechStack/tailwind";
import { Git } from "../TechStack/git";
import { TypeScript } from "../TechStack/typescript";
import { JavaScript } from "../TechStack/javascript";
import { React } from "../TechStack/react";
import { Shadcnui } from "../TechStack/shadcn";
import { Python } from "../TechStack/python";
import { PostgreSQL } from "../TechStack/postgres";
import { Docker } from "../TechStack/docker";
import { Prisma } from "../TechStack/prisma";
import { MongoDB } from "../TechStack/mongo";
import { MySQL } from "../TechStack/mysql";
import { Figma } from "../TechStack/figma";
import { Vercel } from "../TechStack/vercel";
import { Neon } from "../TechStack/neon";
import { Strapi } from "../TechStack/strapi";
import { MagicUI } from "../TechStack/magicui";
import { JWT } from "../TechStack/jwt";
import { OpenAI } from "../TechStack/openai";
import { Zod } from "../TechStack/zod";
import { Redis } from "../TechStack/redis";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
export default function Techstack() {
  const techStack = [
    { name: "Drizzle", Icon: DrizzleORM },
    { name: "Nextjs", Icon: Nextjs },
    { name: "Astro", Icon: Astro },
    {name:"Tailwind CSS", Icon: TailwindCSS},
    {name: "Nodejs", Icon: Nodejs},
    {name: "Express", Icon: Expressjs},
    {name:"Git", Icon: Git},
    {name:"Typescript", Icon: TypeScript},
    {name:"Javascript", Icon: JavaScript},
    {name:"React", Icon: React},
    {name:"Shadcn", Icon:Shadcnui},
    {name:"Python",Icon: Python},
    {name:"PostgreSQL", Icon:PostgreSQL},
    {name:"Docker", Icon:Docker},
    {name:"Prisma", Icon:Prisma},
    {name:"MongoDB",Icon:MongoDB},
    {name:"MySQL",Icon:MySQL},
    {name:"Figma",Icon:Figma},
    {name:"Vercel",Icon:Vercel},
    {name:"Neon", Icon:Neon},
    {name:"Strapi", Icon:Strapi},
    {name:"Magic UI", Icon:MagicUI},
    {name:"JWT", Icon:JWT},
    {name:"OpenAI",Icon:OpenAI},
    {name:"Zod",Icon:Zod},
    {name:"Redis",Icon:Redis}

  ];

  return (
    <Container className="mt-10">
      <h4 className="text-3xl font-semibold">Techstack</h4>
      <div className="mt-8 flex flex-wrap gap-5">
        {techStack.map(({ name, Icon }) => (
          <Tooltip key={name}>
            <TooltipTrigger asChild>
              <span className="inline-flex">
                <Icon className="size-8" />
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>{name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </Container>
  );
}
