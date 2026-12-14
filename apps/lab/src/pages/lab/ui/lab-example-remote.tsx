"use client";

import { Autocomplete } from "@acciiio/ui/autocomplete";
import { useEffect, useState } from "react";

const AIRPORTS = [
  { value: "PUS", label: "Busan" },
  { value: "ICN", label: "Incheon" },
];

export const LabExampleRemote = () => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(typeof AIRPORTS)[number]>();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(AIRPORTS);
  const [error, setError] = useState<string>();
  useEffect(() => {
    setLoading(true);
    setError(undefined);
    const timer = setTimeout(() => {
      setResults(
        AIRPORTS.filter((item) =>
          (item.label + item.value).toLowerCase().includes(query.toLowerCase()),
        ),
      );
      if (query === "error") setError("Unable to load airports");
      setLoading(false);
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);
  return (
    <Autocomplete
      aria-label="Airport"
      options={results}
      value={selected?.value ?? ""}
      onChange={(value) => setSelected(AIRPORTS.find((item) => item.value === value))}
      remote={{ onSearch: setQuery, selectedOptions: selected ? [selected] : [], loading, error }}
    />
  );
};
