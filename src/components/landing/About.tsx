import Container from "../common/Container";

// import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

export default function About() {
  return (
    <Container className="mt-10">
  <h4 className="text-3xl font-semibold">About</h4>

  <ul className="mt-8 flex flex-col gap-2 list-disc pl-5">
    <li>
      Full-stack developer with hands-on experience building performant, scalable, and user-centric web applications.
    </li>
    <li>
      Strong expertise in modern frontend frameworks such as Next.js and Astro, with a focus on clean UI implementation using Tailwind CSS and shadcn/ui.
    </li>
    <li>Solid backend foundation using Node.js, Express.js, Prisma, and PostgreSQL, including API design and JWT-based authentication.</li>
    <li>
    Experienced in designing system architecture, ER diagrams, and data flow diagrams to support maintainable and scalable applications
    </li>
    
  </ul>
</Container>

  );
}
