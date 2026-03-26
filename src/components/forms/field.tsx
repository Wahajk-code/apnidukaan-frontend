import { cn } from "@/lib/utils/cn";

export const Field = ({
  label,
  description,
  error,
  children
}: {
  label: string;
  description?: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <label className="grid gap-2">
    <span className="text-sm font-medium text-ink">{label}</span>
    {children}
    {description ? <span className="text-xs text-ink-soft">{description}</span> : null}
    {error ? <span className={cn("text-xs text-destructive")}>{error}</span> : null}
  </label>
);
