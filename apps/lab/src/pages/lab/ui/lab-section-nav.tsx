"use client";

import { useEffect, useState } from "react";

interface LabSectionNavProps {
  sections: { id: string; title: string }[];
}

export const LabSectionNav = ({ sections }: LabSectionNavProps) => {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).reverse();
    const last = targets[0];
    if (!last) return;

    let offset = 0;
    const handleScroll = () => {
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      // Several short sections can share the last screen. Honor the requested link there.
      if (atBottom) {
        const target = targets.find((section) => section && `#${section.id}` === location.hash);
        setActiveId(target && target.getBoundingClientRect().top >= 0 ? target.id : last.id);
        return;
      }
      const current = targets.find(
        (section) => section && section.getBoundingClientRect().top <= offset,
      );
      setActiveId(current?.id ?? sections[0].id);
    };
    const handleResize = () => {
      offset = Number.parseFloat(getComputedStyle(last).scrollMarginTop) + 1;
      handleScroll();
    };
    handleResize();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [sections]);

  return (
    <nav
      aria-label="Jump to section"
      className="sticky top-0 z-10 mt-4 flex flex-wrap gap-1 border-b bg-background py-2 text-sm @3xl:gap-6 @3xl:py-0"
    >
      {sections.map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={activeId === id ? "location" : undefined}
          className="rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:bg-muted aria-[current=location]:text-foreground @3xl:rounded-none @3xl:border-b-2 @3xl:border-transparent @3xl:px-0 @3xl:py-3 @3xl:text-sm @3xl:aria-[current=location]:border-foreground @3xl:aria-[current=location]:bg-transparent"
        >
          {title}
        </a>
      ))}
    </nav>
  );
};
