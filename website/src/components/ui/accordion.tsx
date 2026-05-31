import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

type AccordionContextValue = {
  value?: string;
  setValue: (value: string) => void;
  collapsible?: boolean;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<string | null>(null);

type AccordionProps = React.HTMLAttributes<HTMLDivElement> & {
  type?: "single";
  collapsible?: boolean;
  defaultValue?: string;
};

function Accordion({
  className,
  collapsible,
  defaultValue,
  ...props
}: AccordionProps) {
  const [value, setCurrentValue] = React.useState<string | undefined>(defaultValue);
  const setValue = React.useCallback(
    (nextValue: string) => {
      setCurrentValue((current) =>
        current === nextValue && collapsible ? undefined : nextValue,
      );
    },
    [collapsible],
  );

  return (
    <AccordionContext.Provider value={{ value, setValue, collapsible }}>
      <div className={className} {...props} />
    </AccordionContext.Provider>
  );
}

const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value: string }
>(({ className, value, children, ...props }, ref) => (
  <AccordionItemContext.Provider value={value}>
    <div ref={ref} className={cn("border-b border-border", className)} {...props}>
      {children}
    </div>
  </AccordionItemContext.Provider>
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const context = React.useContext(AccordionContext);
  const value = React.useContext(AccordionItemContext);

  return (
    <div className="flex">
      <button
        ref={ref}
        type="button"
        aria-expanded={context?.value === value}
        aria-controls={value ? `${value}-content` : undefined}
        data-state={context?.value === value ? "open" : "closed"}
        className={cn(
          "flex flex-1 items-center justify-between gap-4 py-4 text-left text-sm font-medium transition-all hover:text-ivory focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          className,
        )}
        onClick={(event) => {
          if (value) {
            context?.setValue(value);
          }
          onClick?.(event);
        }}
        {...props}
      >
        {children}
        <AccordionChevron />
      </button>
    </div>
  );
});
AccordionTrigger.displayName = "AccordionTrigger";

function AccordionChevron() {
  const context = React.useContext(AccordionContext);
  const value = React.useContext(AccordionItemContext);
  const isOpen = context?.value === value;

  return (
    <ChevronDown
      className={cn(
        "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
        isOpen && "rotate-180",
      )}
    />
  );
}

const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <AccordionContentInner ref={ref} className={className} {...props}>
    {children}
  </AccordionContentInner>
));
AccordionContent.displayName = "AccordionContent";

const AccordionContentInner = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(AccordionContext);
  const value = React.useContext(AccordionItemContext);

  if (context?.value !== value) {
    return null;
  }

  return (
    <div
      ref={ref}
      id={value ? `${value}-content` : undefined}
      className="overflow-hidden text-sm"
      {...props}
    >
      <div className={cn("pb-4 pt-0", className)}>{children}</div>
    </div>
  );
});

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
