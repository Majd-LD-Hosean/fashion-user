"use client";

import React, { useId } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { cn } from "@/lib/utils";

const typeClass: Record<
  "success" | "warning" | "error" | "violet" | "default",
  string
> = {
  success: "!bg-primary !text-primary-foreground",
  warning: "!bg-secondary !text-secondary-foreground",
  error: "!bg-destructive !text-destructive-foreground",
  violet: "!bg-accent !text-accent-foreground",
  default: "!bg-popover !text-popover-foreground !border !border-border",
};

export interface TooltipProps {
  children: React.ReactNode;
  text: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: boolean;
  boxAlign?: "left" | "right" | "center";
  type?: keyof typeof typeClass;
  tip?: boolean;
  center?: boolean;
}

const placeFor = (
  position: TooltipProps["position"],
  boxAlign: TooltipProps["boxAlign"],
): React.ComponentProps<typeof ReactTooltip>["place"] => {
  const p = position ?? "top";
  const a = boxAlign ?? "center";
  if (a === "left") {
    if (p === "top") return "top-start";
    if (p === "bottom") return "bottom-start";
    if (p === "left") return "left-start";
    return "right-start";
  }
  if (a === "right") {
    if (p === "top") return "top-end";
    if (p === "bottom") return "bottom-end";
    if (p === "left") return "left-end";
    return "right-end";
  }
  return p;
};

export function Tooltip({
  children,
  text,
  position = "top",
  delay = true,
  boxAlign = "center",
  type = "default",
  tip = true,
  center = true,
}: TooltipProps) {
  const uid = useId().replace(/:/g, "");
  const id = `tt-${uid}`;

  return (
    <>
      <span
        data-tooltip-id={id}
        className="inline-flex max-w-full font-sans"
      >
        {children}
      </span>
      <ReactTooltip
        id={id}
        content={text}
        place={placeFor(position, boxAlign)}
        delayShow={delay ? 500 : 0}
        opacity={1}
        noArrow={!tip}
        className={cn(
          "!z-50 !max-w-52 !rounded-lg !px-3 !py-2 !text-[13px] !shadow-md",
          typeClass[type],
          center ? "!text-center" : "!text-start",
        )}
      />
    </>
  );
}
