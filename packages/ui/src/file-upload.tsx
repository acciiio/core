"use client";

import { useControllableValue } from "@acciiio/hooks/use-controllable-value";
import { cn } from "cn";
import { FileIcon, UploadIcon, XIcon } from "lucide-react";
import { useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState } from "react";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "./attachment.js";
import { FieldError } from "./field.js";
import { Label } from "./label.js";
import { useFormReset } from "./use-input-reset.js";

interface FileUploadProps {
  label?: string;
  disabled?: boolean;
  multiple?: boolean;
  accept?: string;
  maxBytes?: number;
  maxFiles?: number;
  name?: string;
  value?: File[];
  defaultValue?: File[];
  onChange?: (files: File[]) => void;
  className?: string;
}

const FileThumbnail = ({ file }: { file: File }) => {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const src = URL.createObjectURL(file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  return (
    <img alt="" src={url} width={40} height={40} className="size-10 rounded-md object-cover" />
  );
};

const matches = (file: File, types: string[]) =>
  types.some((type) => {
    if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
    if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1));
    return file.type === type;
  });

const keyOf = (file: File) => [file.name, file.size, file.lastModified].join(":");

/** Selection and previews only. Enforce file constraints again on the receiving server. */
export const FileUpload = ({
  label = "Choose or drop files",
  name,
  disabled,
  multiple,
  accept,
  maxBytes = Infinity,
  maxFiles = Infinity,
  value,
  defaultValue = [],
  onChange,
  className,
}: FileUploadProps) => {
  const [files, setFiles] = useControllableValue(value, defaultValue, onChange);
  const [errors, setErrors] = useState<string[]>([]);
  const errorId = useId();
  const input = useRef<HTMLInputElement>(null);
  const syncFiles = (selection = files) => {
    const transfer = new DataTransfer();
    for (const file of selection) transfer.items.add(file);
    if (input.current) input.current.files = transfer.files;
  };

  const add = (incoming: FileList) => {
    const limit = multiple ? maxFiles : Math.min(1, maxFiles);
    const next = multiple ? [...files] : [];
    const seen = new Set(next.map(keyOf));
    const rejected: string[] = [];
    const types = accept
      ?.toLowerCase()
      .split(",")
      .map((type) => type.trim())
      .filter(Boolean);
    for (const file of incoming) {
      const key = keyOf(file);
      if (seen.has(key)) continue;
      if (types?.length && !matches(file, types)) rejected.push(`${file.name}: unsupported type`);
      else if (file.size > maxBytes) rejected.push(`${file.name}: file too large`);
      else if (next.length >= limit) rejected.push(`${file.name}: too many files`);
      else {
        seen.add(key);
        next.push(file);
      }
    }
    setErrors(rejected);
    // A native picker changes the input before validation. A drop leaves it intact.
    if (incoming === input.current?.files) syncFiles();
    if (next.length > (multiple ? files.length : 0)) setFiles(next);
  };
  // Preserve a selection made while the server HTML was still hydrating.
  const hydrate = useEffectEvent(() => {
    const incoming = input.current?.files;
    if (!files.length && incoming?.length) add(incoming);
  });
  useFormReset(input, () => {
    setErrors([]);
    if (value === undefined) setFiles(defaultValue);
    syncFiles(value ?? defaultValue);
  });
  useLayoutEffect(() => {
    hydrate();
  }, []);
  useLayoutEffect(syncFiles, [files]);
  return (
    <div data-slot="file-upload" className={cn("grid gap-2", className)}>
      <Label
        className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed p-6 text-center text-sm focus-within:ring-2 focus-within:ring-ring hover:bg-muted has-disabled:cursor-not-allowed has-disabled:opacity-50"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (!disabled) add(e.dataTransfer.files);
        }}
      >
        <UploadIcon className="size-5" />
        {label}
        <input
          ref={input}
          type="file"
          aria-invalid={errors.length > 0 || undefined}
          aria-describedby={errors.length > 0 ? errorId : undefined}
          className="sr-only"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            if (e.target.files) add(e.target.files);
          }}
        />
      </Label>
      <FieldError id={errorId} className="break-words">
        {errors.join(", ")}
      </FieldError>
      {files.map((file) => (
        <Attachment key={keyOf(file)} className="w-full">
          <AttachmentMedia variant={file.type.startsWith("image/") ? "image" : "icon"}>
            {file.type.startsWith("image/") ? <FileThumbnail file={file} /> : <FileIcon />}
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{file.name}</AttachmentTitle>
            <AttachmentDescription>{file.size.toLocaleString("en-US")} bytes</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction
              size="icon-sm"
              disabled={disabled}
              aria-label={`Remove ${file.name}`}
              onClick={() => {
                setErrors([]);
                setFiles(files.filter((item) => item !== file));
              }}
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </div>
  );
};
