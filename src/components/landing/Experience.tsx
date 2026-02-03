"use client";

import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
import Container from "../common/Container";

const RESUME_DATA = {
  experience: [
    {
      role: "Full Stack Developer",
      company: "Endure Technology Solutions",
      period: "Sept 2025 - Present",
      location: "Margao, Goa",
      achievements: [
        "Built and optimized a client-facing static website using Astro and Tailwind CSS, improving performance by minimizing JavaScript and leveraging partial hydration.",
        "Designed comprehensive system architecture for an in-house project (Salty Devs) using ER diagrams, DFDs, and use-case diagrams.",
        "Contributed to the rebuild of the company website, focusing on performance, maintainability, and modern frontend practices.",
      ],
    },
  
  ],

};

export function Experience() {
  return (
    <Container className="mt-10">
    <div className="w-full max-w-4xl mx-auto bg-background">

        {/* Experience */}
        <div className="space-y-6">
          <h4 className="text-3xl font-semibold scroll-my-20" id="work">Experience</h4>

          <div className="space-y-8">
            {RESUME_DATA.experience.map((job, index) => (
              <div key={index} className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {job.role}
                    </h3>
                    <p className="font-medium">{job.company}</p>
                    <p className="text-xs text-muted-foreground">
                      {job.location}
                    </p>
                  </div>
                  <Badge variant="secondary" className="w-fit">
                    {job.period}
                  </Badge>
                </div>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-accent mt-0.5">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                {/* {index < RESUME_DATA.experience.length - 1 && (
                  <Separator className="mt-6" />
                )} */}
              </div>
            ))}
          </div>
        </div>

        
        </div>
        </Container>
  );
}
