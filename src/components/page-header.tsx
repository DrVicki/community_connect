import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export default function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <section className={cn("py-12 text-center bg-card border-b", className)}>
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground font-headline">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
