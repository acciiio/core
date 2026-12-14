import { notFound } from "next/navigation";
import type { ComponentType } from "react";

/**
 * Wraps a development-only page (the Lab, conventions 8.4): production builds answer 404 before
 * the page renders, so none of its content reaches the HTML. A layout cannot do this, because
 * Next.js renders a layout and its page at the same time.
 */
export const devOnly = (Page: ComponentType) => {
  const DevOnlyPage = () => {
    if (process.env.NODE_ENV !== "development") {
      notFound();
    }

    return <Page />;
  };

  return DevOnlyPage;
};
