'use client';

import { projects } from '@/data/Projects';
import { Link } from 'next-view-transitions';

import Container from '../common/Container';
import { ProjectList } from '../projects/ProjectList'
import { Button } from '../ui/button';

export default function Projects() {
  return (
    <Container className="mt-20">
      <h4 className="text-3xl font-semibold scroll-my-20" id="projects">Projects</h4>
      <ProjectList className="mt-8" projects={projects.slice(0, 4)} />
      <div className="mt-8 flex justify-center">
        <Button variant="outline">
          <Link href="/projects">Show all projects</Link>
        </Button>
      </div>
    </Container>
  );
}