import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import SectionHeading from "../SectionHeading";
import ProjectsGrid from "../ProjectsGrid";

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <SectionHeading index={3} title={t("title")} subtitle={t("subtitle")} />
      <ProjectsGrid projects={projects} />
    </section>
  );
}
