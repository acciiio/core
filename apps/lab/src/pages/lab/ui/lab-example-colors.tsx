"use client";

export const LabExampleColors = () => {
  return (
    <div className="grid gap-3 @lg/examples:grid-cols-3">
      {["success", "warning", "info"].map((tone) => (
        <div className="overflow-hidden rounded-lg border" key={tone}>
          <div
            className="p-4 font-medium capitalize"
            style={{ color: `var(--${tone}-foreground)`, background: `var(--${tone})` }}
          >
            {tone}
          </div>
          {["", "-border", "-foreground"].map((suffix) => (
            <div key={suffix} className="flex items-center gap-2 px-3 py-1.5 text-xs">
              <span
                className="size-4 rounded border"
                style={{ background: `var(--${tone}${suffix})` }}
              />
              --{tone}
              {suffix}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
