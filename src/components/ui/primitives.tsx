"use client";

import * as React from "react";

import { cn } from "@/lib/utils/cn";

const buttonVariants = {
  primary:
    "bg-[linear-gradient(135deg,var(--primary),var(--primary-soft))] text-white shadow-card hover:opacity-95",
  secondary: "bg-secondary text-white hover:opacity-95",
  outline: "border border-[rgba(121,113,157,0.14)] bg-white/88 text-ink hover:bg-surface-low",
  ghost: "bg-transparent text-ink hover:bg-white/70",
  destructive: "bg-destructive text-white",
  success: "bg-success text-white",
  warning: "bg-warning text-white"
} as const;

export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof buttonVariants }
>(({ className, variant = "primary", ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center rounded-pill px-4 py-2.5 text-sm font-semibold transition",
      buttonVariants[variant],
      className
    )}
    {...props}
  />
));
Button.displayName = "Button";

export const IconButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }
>(({ className, label, ...props }, ref) => (
  <button
    aria-label={label}
    ref={ref}
    className={cn(
      "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-ambient transition hover:bg-surface-low",
      className
    )}
    {...props}
  />
));
IconButton.displayName = "IconButton";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-xl bg-white px-4 py-3 text-sm text-ink shadow-[inset_0_0_0_1px_rgba(121,113,157,0.14)] placeholder:text-ink-soft",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-28 w-full rounded-xl bg-white px-4 py-3 text-sm shadow-[inset_0_0_0_1px_rgba(121,113,157,0.14)]",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "w-full rounded-xl bg-white px-4 py-3 text-sm text-ink shadow-[inset_0_0_0_1px_rgba(121,113,157,0.14)]",
        className
      )}
      {...props}
    />
  )
);
Select.displayName = "Select";

export const Checkbox = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cn("h-4 w-4 rounded border-outline text-primary", className)} type="checkbox" {...props} />
);

export const Switch = ({
  checked,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { checked: boolean }) => (
  <button
    aria-pressed={checked}
    className={cn(
      "inline-flex h-7 w-12 items-center rounded-full p-1 transition",
      checked ? "bg-primary" : "bg-[rgba(147,150,255,0.35)]"
    )}
    type="button"
    {...props}
  >
    <span
      className={cn(
        "h-5 w-5 rounded-full bg-white transition",
        checked ? "translate-x-5" : "translate-x-0"
      )}
    />
  </button>
);

export const RadioGroup = ({
  options,
  value,
  onChange
}: {
  options: Array<{ label: string; value: string }>;
  value: string;
  onChange: (value: string) => void;
}) => (
  <div className="grid gap-3">
    {options.map((option) => (
      <label
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm",
          value === option.value ? "border-primary bg-[rgba(69,70,215,0.05)]" : "border-outline bg-white"
        )}
        key={option.value}
      >
        <input
          checked={value === option.value}
          className="h-4 w-4 text-primary"
          name="radio-group"
          onChange={() => onChange(option.value)}
          type="radio"
        />
        {option.label}
      </label>
    ))}
  </div>
);

export const Badge = ({
  children,
  tone = "default"
}: {
  children: React.ReactNode;
  tone?: "default" | "success" | "warning" | "secondary";
}) => (
  <span
    className={cn(
      "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
      tone === "success" && "bg-[rgba(21,128,61,0.1)] text-success",
      tone === "warning" && "bg-[rgba(217,119,6,0.1)] text-warning",
      tone === "secondary" && "bg-[rgba(0,99,132,0.1)] text-secondary",
      tone === "default" && "bg-[rgba(69,70,215,0.1)] text-primary"
    )}
  >
    {children}
  </span>
);

export const Avatar = ({ fallback }: { fallback: string }) => (
  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
    {fallback}
  </div>
);

export const Card = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "rounded-[28px] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.88))] p-5 shadow-card",
      className
    )}
    {...props}
  />
);

export const Tabs = ({
  items,
  active,
  onChange
}: {
  items: Array<{ label: string; value: string }>;
  active: string;
  onChange?: (value: string) => void;
}) => (
  <div className="flex gap-2 overflow-x-auto rounded-full bg-white/75 p-1">
    {items.map((item) => (
      <button
        className={cn(
          "rounded-full px-4 py-2 text-sm font-medium transition",
          active === item.value ? "bg-primary text-white" : "text-ink-soft"
        )}
        key={item.value}
        onClick={() => onChange?.(item.value)}
        type="button"
      >
        {item.label}
      </button>
    ))}
  </div>
);

export const Breadcrumb = ({ items }: { items: Array<{ label: string; href?: string }> }) => (
  <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
    {items.map((item, index) => (
      <React.Fragment key={`${item.label}-${index}`}>
        {index > 0 ? <span>/</span> : null}
        {item.href ? <a href={item.href}>{item.label}</a> : <span className="text-ink">{item.label}</span>}
      </React.Fragment>
    ))}
  </nav>
);

export const Tooltip = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <span title={label}>{children}</span>
);

export const DropdownMenu = ({
  triggerLabel,
  items
}: {
  triggerLabel: string;
  items: Array<{ label: string }>;
}) => (
  <details className="relative">
    <summary className="cursor-pointer list-none rounded-pill border border-[rgba(121,113,157,0.14)] bg-white px-4 py-2 text-sm">
      {triggerLabel}
    </summary>
    <div className="absolute right-0 z-20 mt-2 min-w-40 rounded-2xl bg-white p-2 shadow-card">
      {items.map((item) => (
        <button className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-low" key={item.label} type="button">
          {item.label}
        </button>
      ))}
    </div>
  </details>
);

export const EmptyState = ({
  title,
  description
}: {
  title: string;
  description: string;
}) => (
  <Card className="text-center">
    <h3 className="editorial-title text-2xl font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-ink-soft">{description}</p>
  </Card>
);

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded-2xl bg-[rgba(147,150,255,0.25)]", className)} />
);

export const Spinner = () => (
  <div className="h-5 w-5 animate-spin rounded-full border-2 border-[rgba(69,70,215,0.25)] border-t-primary" />
);

export const Pagination = ({ page = 1, totalPages = 3 }: { page?: number; totalPages?: number }) => (
  <div className="flex items-center gap-2">
    {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => (
      <span
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full text-sm",
          item === page ? "bg-primary text-white" : "bg-white text-ink-soft"
        )}
        key={item}
      >
        {item}
      </span>
    ))}
  </div>
);

export const PriceDisplay = ({
  value,
  compareAt
}: {
  value: string;
  compareAt?: string;
}) => (
  <div className="flex items-center gap-2">
    <span className="text-lg font-semibold text-ink">{value}</span>
    {compareAt ? <span className="text-sm text-ink-soft line-through">{compareAt}</span> : null}
  </div>
);

export const StatusPill = ({ status }: { status: string }) => (
  <Badge tone={status === "open" || status === "confirmed" ? "success" : "warning"}>{status}</Badge>
);

export const Modal = ({
  open,
  title,
  description,
  children
}: {
  open: boolean;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) =>
  open ? (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/35 p-4">
      <Card className="max-w-md">
        <h3 className="text-xl font-semibold">{title}</h3>
        {description ? <p className="mt-2 text-sm text-ink-soft">{description}</p> : null}
        {children}
      </Card>
    </div>
  ) : null;

export const Drawer = ({
  open,
  title,
  children
}: {
  open: boolean;
  title: string;
  children?: React.ReactNode;
}) =>
  open ? (
    <div className="fixed inset-0 z-40 bg-ink/30">
      <div className="absolute bottom-0 left-0 right-0 rounded-t-[28px] bg-white p-5 shadow-card">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  ) : null;

export const ToastViewport = ({
  toasts,
  onDismiss
}: {
  toasts: Array<{ id: string; title: string; description?: string }>;
  onDismiss: (id: string) => void;
}) => (
  <div aria-live="polite" className="fixed right-4 top-4 z-50 grid gap-3">
    {toasts.map((toast) => (
      <Card className="w-72 p-4" key={toast.id}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">{toast.title}</p>
            {toast.description ? <p className="mt-1 text-xs text-ink-soft">{toast.description}</p> : null}
          </div>
          <button onClick={() => onDismiss(toast.id)} type="button">
            x
          </button>
        </div>
      </Card>
    ))}
  </div>
);

export const ConfirmDialog = ({
  open,
  title,
  description,
  onConfirm,
  onCancel
}: {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
}) => (
  <Modal description={description} open={open} title={title}>
    <div className="mt-6 flex gap-3">
      <Button onClick={onConfirm} variant="destructive">
        Confirm
      </Button>
      <Button onClick={onCancel} variant="outline">
        Cancel
      </Button>
    </div>
  </Modal>
);
