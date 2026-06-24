import clsx from "clsx"

export function SectionHeading({
  number,
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"h2"> & { number: string }) {
  return (
    <h2
      className={clsx(
        className,
        "inline-flex items-center rounded-full px-4 py-1 text-primary ring-1 ring-primary/50 ring-inset"
      )}
      {...props}
    >
      <span className="font-mono text-sm" aria-hidden="true">
        {number.padStart(2, "0")}
      </span>
      <span className="ml-3 h-3.5 w-px bg-foreground/50" />
      <span className="ml-3 text-base font-medium tracking-tight">
        {children}
      </span>
    </h2>
  )
}
