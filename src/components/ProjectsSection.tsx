"use client";

import { personalData } from "@/data/personal";
import ProjectCard from "./ProjectCard";
import FadeIn, { StaggerContainer, StaggerItem } from "./FadeIn";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Projects</h2>
        </FadeIn>
        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
          {personalData.projects.map((project) => (
            <StaggerItem key={project.title}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
