import { cn } from "@/lib/utils";
import React from "react";

interface SectionWrapperProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}
const SectionWrapper = ({ title, description, children, className }: SectionWrapperProps) => {
  return (
    <div className={cn("flex flex-col gap-4 px-60 mb-20", className)}>
      {title && (
        <h2 className="text-4xl font-semibold border-b-2 border-amber-400 w-fit text-zinc-600 dark:text-zinc-300">
          {title}
        </h2>
      )}
      {description && <p className="text-lg text-zinc-600 dark:text-zinc-300">{description}</p>}
      {children}
    </div>
  );
};

export default SectionWrapper;
