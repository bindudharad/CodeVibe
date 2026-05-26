"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        neon: "bg-gradient-to-r from-cyanPulse to-blue-400 text-void shadow-glow",
        magenta: "bg-gradient-to-r from-pinkPulse to-rose-400 text-void shadow-pink",
        ghost: "border border-white/10 bg-white/[0.06] text-white hover:border-cyanPulse/45",
        mint: "bg-gradient-to-r from-mint to-emerald-300 text-void shadow-glow"
      },
      size: {
        sm: "min-h-9 px-3",
        md: "min-h-10 px-4",
        lg: "min-h-12 px-5"
      }
    },
    defaultVariants: {
      variant: "neon",
      size: "md"
    }
  }
);

type ButtonProps = HTMLMotionProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
