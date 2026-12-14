"use client";

export const LabExampleTypography = () => {
  return (
    <div className="grid gap-3">
      <div className="text-3xl font-semibold tracking-tight">Project overview</div>
      <div className="text-lg font-semibold">Recent activity</div>
      <div className="text-sm">Your changes are ready for review.</div>
      <div className="text-xs text-muted-foreground">Updated 5 minutes ago</div>
    </div>
  );
};
