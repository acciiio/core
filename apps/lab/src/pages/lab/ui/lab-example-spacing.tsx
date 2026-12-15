"use client";

export const LabExampleSpacing = () => {
  return (
    <div className="grid gap-5">
      {[1, 2, 4, 6, 8, 12].map((step) => (
        <div key={step} className="flex items-center gap-3">
          <span className="w-6 tabular-nums">{step}</span>
          <span
            className="h-2 rounded-full bg-primary"
            style={{ width: `calc(var(--spacing) * ${step})` }}
          />
        </div>
      ))}
      <div className="flex flex-wrap gap-5">
        <span className="rounded-sm border p-4 shadow-xs">Small</span>
        <span className="rounded-md border p-4 shadow-sm">Medium</span>
        <span className="rounded-xl border p-4 shadow-lg">Large</span>
      </div>
    </div>
  );
};
