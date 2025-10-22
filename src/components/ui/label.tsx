import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  asChild?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "label";
    return (
      <Comp
        className={cn(
          "block text-sm font-medium text-slate-700 dark:text-slate-200",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Label.displayName = "Label";
