import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  "rounded-2xl border bg-white dark:bg-slate-900 text-card-foreground",
  {
    variants: {
      variant: {
        default: "border-slate-200/80 dark:border-slate-700/60 shadow-sm",
        elevated:
          "border-slate-200/80 dark:border-slate-700/60 shadow-md hover:shadow-lg transition-shadow duration-300",
        outline:
          "bg-transparent border-slate-200 dark:border-slate-700 shadow-none",
        ghost:
          "border-transparent shadow-none hover:shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all",
        compact: "border-slate-200/80 dark:border-slate-700/60 shadow-sm",
      },
      padding: {
        default: "",
        none: "[&_.card-section]:p-0",
        sm: "[&_.card-section]:p-3",
        md: "[&_.card-section]:p-4",
        lg: "[&_.card-section]:p-6",
        compact:
          "[&_.card-section]:p-3 [&_.card-header]:pb-2 [&_.card-footer]:pt-2",
      },
      spacing: {
        default: "",
        tight: "[&_.card-section]:space-y-1.5",
        none: "[&_.card-section]:space-y-0",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "default",
      spacing: "default",
    },
  },
);

interface CardProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, spacing, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding, spacing, className }))}
      {...props}
    />
  ),
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    dense?: boolean;
    withDivider?: boolean;
  }
>(({ className, dense, withDivider, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "card-section card-header flex flex-col space-y-1.5 px-6 pt-6 pb-4",
      dense && "px-5 pt-5 pb-3 space-y-1",
      withDivider && "border-b border-slate-100 dark:border-slate-800",
      className,
    )}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLDivElement> & {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    size?: "sm" | "md" | "lg";
  }
>(({ className, as: As = "h2", size = "md", ...props }, ref: any) => {
  const Component = As as any;
  return (
    <Component
      ref={ref}
      className={cn(
        "font-semibold leading-tight tracking-tight text-slate-700 dark:text-slate-200",
        size === "sm" && "text-sm",
        size === "md" && "text-base",
        size === "lg" && "text-lg",
        className,
      )}
      {...props}
    />
  );
});
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    compact?: boolean;
  }
>(({ className, compact, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-xs text-slate-500 dark:text-slate-400 leading-relaxed",
      compact && "line-clamp-2",
      className,
    )}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    dense?: boolean;
    fullWidth?: boolean;
  }
>(({ className, dense, fullWidth, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "card-section px-6 pb-6 pt-0",
      dense && "px-5 py-3",
      fullWidth && "px-0",
      className,
    )}
    {...props}
  />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    dense?: boolean;
    align?: "left" | "center" | "right" | "between";
    withDivider?: boolean;
  }
>(({ className, dense, align = "left", withDivider, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "card-section card-footer flex items-center px-6 pb-6 pt-0",
      dense && "px-5 py-3",
      withDivider && "border-t border-slate-100 dark:border-slate-800 pt-4",
      align === "center" && "justify-center",
      align === "right" && "justify-end",
      align === "between" && "justify-between",
      className,
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

const CompactCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <Card
    ref={ref}
    variant="compact"
    padding="compact"
    spacing="tight"
    className={className}
    {...props}
  />
));
CompactCard.displayName = "CompactCard";

const MinimalCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <Card
    ref={ref}
    variant="outline"
    padding="sm"
    spacing="tight"
    className={cn("shadow-sm", className)}
    {...props}
  />
));
MinimalCard.displayName = "MinimalCard";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  CompactCard,
  MinimalCard,
  type CardProps,
};
