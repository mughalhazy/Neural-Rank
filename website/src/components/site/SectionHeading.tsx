import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy: string;
};

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <Badge
        variant="outline"
        className="mb-4 border-softgold/30 bg-softgold/10 text-softgold"
      >
        {eyebrow}
      </Badge>
      <h2 className="font-display text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-stone md:text-lg">{copy}</p>
    </div>
  );
}
