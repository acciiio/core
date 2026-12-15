"use client";

import { Input } from "@acciiio/ui/input";
import { Select } from "@acciiio/ui/select";

export const LabExampleSize = () => {
  return (
    <div className="grid gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="grid grid-cols-2 gap-3">
          <Input aria-label={`Search ${size}`} controlSize={size} placeholder={size} />
          <Select
            aria-label={`Region ${size}`}
            controlSize={size}
            placeholder="Region"
            options={[
              { label: "Seoul", value: "seoul" },
              { label: "Busan", value: "busan" },
            ]}
          />
        </div>
      ))}
    </div>
  );
};
