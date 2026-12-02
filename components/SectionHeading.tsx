import Reveal from "./Reveal";

type Props = {
  index: number;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ index, title, subtitle }: Props) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-4 font-mono text-xs text-muted">
        <span className="text-accent">{String(index).padStart(2, "0")}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-xl text-lg text-muted">{subtitle}</p>}
    </Reveal>
  );
}
