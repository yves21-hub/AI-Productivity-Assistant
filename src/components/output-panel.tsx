import { useEffect, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type OutputPanelProps = {
  value: string;
  onChange: (value: string) => void;
  title?: string;
  placeholder?: string;
  filename?: string;
  minRows?: number;
};

export function OutputPanel({
  value,
  onChange,
  title = "Output",
  placeholder = "Your AI-generated result will appear here. You can edit it before copying.",
  filename = "nexa-output.md",
  minRows = 16,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    if (!value.trim()) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Couldn't access the clipboard");
    }
  };

  const download = () => {
    if (!value.trim()) return;
    const url = URL.createObjectURL(new Blob([value], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="surface-card flex min-h-0 flex-col p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold">{title}</h2>
          <p className="truncate text-xs text-muted-foreground">Editable before you share it</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" onClick={download} disabled={!value.trim()}>
            <Download /> <span className="hidden sm:inline">Download</span>
          </Button>
          <Button size="sm" onClick={copy} disabled={!value.trim()}>
            {copied ? <Check /> : <Copy />} Copy
          </Button>
        </div>
      </div>

      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={minRows}
        className="mt-4 flex-1 resize-y bg-muted/40 font-mono text-[13px] leading-relaxed"
      />
    </div>
  );
}
