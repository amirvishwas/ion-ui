"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionContextType {
  value: string | null;
  onValueChange: (value: string | null) => void;
  type: "single" | "multiple";
  multipleValues: string[];
  onMultipleValueChange: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextType>({
  value: null,
  onValueChange: () => {},
  type: "single",
  multipleValues: [],
  onMultipleValueChange: () => {},
});

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  defaultValue?: string;
  collapsible?: boolean;
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, type = "single", defaultValue, children, ...props }, ref) => {
    const [value, setValue] = React.useState<string | null>(defaultValue || null);
    const [multipleValues, setMultipleValues] = React.useState<string[]>(
      defaultValue ? [defaultValue] : []
    );

    const handleSingleChange = (newValue: string | null) => setValue(newValue);
    const handleMultipleChange = (newValue: string) => {
      setMultipleValues(prev =>
        prev.includes(newValue) ? prev.filter(v => v !== newValue) : [...prev, newValue]
      );
    };

    return (
      <AccordionContext.Provider
        value={{
          value,
          onValueChange: handleSingleChange,
          type,
          multipleValues,
          onMultipleValueChange: handleMultipleChange,
        }}
      >
        <div ref={ref} className={cn("", className)} {...props}>
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = "Accordion";

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-value={value}
        className={cn("border-b", className)}
        {...props}
      >
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child as React.ReactElement<{ itemValue?: string }>, { itemValue: value });
          }
          return child;
        })}
      </div>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  itemValue?: string;
}

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, children, itemValue, ...props }, ref) => {
    const { value, onValueChange, type, multipleValues, onMultipleValueChange } =
      React.useContext(AccordionContext);
    
    const isOpen = type === "multiple"
      ? multipleValues.includes(itemValue || "")
      : value === itemValue;

    const handleClick = () => {
      if (type === "multiple") {
        onMultipleValueChange(itemValue || "");
      } else {
        onValueChange(isOpen ? null : (itemValue || null));
      }
    };

    return (
      <div className="flex">
        <button
          ref={ref}
          type="button"
          aria-expanded={isOpen}
          onClick={handleClick}
          className={cn(
            "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[aria-expanded=true]>svg]:rotate-180",
            className
          )}
          {...props}
        >
          {children}
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
        </button>
      </div>
    );
  }
);
AccordionTrigger.displayName = "AccordionTrigger";

interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  itemValue?: string;
}

const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, itemValue, ...props }, ref) => {
    const { value, type, multipleValues } = React.useContext(AccordionContext);
    const isOpen = type === "multiple"
      ? multipleValues.includes(itemValue || "")
      : value === itemValue;

    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden text-sm transition-all duration-300",
          isOpen ? "animate-fade-in" : "hidden",
          className
        )}
        {...props}
      >
        <div className="pb-4 pt-0">{children}</div>
      </div>
    );
  }
);
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
