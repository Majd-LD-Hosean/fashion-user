"use client";

import React, { Fragment } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type TTabVariant = "primary" | "secondary";

export interface ITab {
  title?: string;
  value: string;
  disabled?: boolean;
  icon?: string;
  tooltip?: string;
}

interface TabsProps {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  tabs: ITab[];
  disabled?: boolean;
  variant?: TTabVariant;
}

interface TabProps extends ITab {
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  variant: TTabVariant;
}

const getClasses = (
  isSelected: boolean,
  disabled: boolean,
  variant: TTabVariant,
) => {
  let classes = cn(
    "relative box-border flex gap-0.5 overflow-visible font-sans text-sm duration-100",
    disabled ? "cursor-not-allowed" : "cursor-pointer",
  );
  if (isSelected) {
    if (variant === "primary") {
      classes += " -mb-px border-b-2 border-foreground text-foreground";
    } else {
      classes += " bg-foreground text-background";
    }
  } else if (variant === "secondary") {
    classes += disabled ? " bg-muted text-muted-foreground" : " bg-muted/70 text-foreground";
  } else {
    classes += " text-muted-foreground hover:text-foreground";
  }
  if (variant === "primary") {
    classes += " pb-[5px]";
  } else {
    classes += " h-6 items-center rounded-md px-1.5 text-[13px]";
  }
  if (disabled && !isSelected) {
    classes += " text-muted-foreground";
  }
  return classes;
};

const Tab = ({
  selected,
  setSelected,
  title,
  value,
  disabled = false,
  icon,
  variant,
}: TabProps) => {
  if (!title && !icon) {
    return null;
  }

  return (
    <div
      role="tab"
      tabIndex={disabled ? -1 : 0}
      aria-selected={selected === value}
      className={getClasses(selected === value, disabled, variant)}
      onClick={() => {
        if (!disabled) {
          setSelected(value);
        }
      }}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSelected(value);
        }
      }}
    >
      {icon ? (
        // eslint-disable-next-line @next/next/no-img-element -- external tab icons optional
        <img src={icon} alt={title ?? ""} width={16} height={16} className="shrink-0" />
      ) : null}
      {title ? <div>{title}</div> : null}
    </div>
  );
};

export const Tabs = ({
  selected,
  setSelected,
  tabs,
  disabled = false,
  variant = "primary",
}: TabsProps) => {
  return (
    <div
      role="tablist"
      className={cn(
        "flex",
        disabled && "cursor-not-allowed",
        variant === "primary"
          ? "gap-6 border-b border-border pb-px"
          : "gap-2",
      )}
    >
      {tabs.map((tab) => (
        <Fragment key={tab.value}>
          {tab.tooltip ? (
            <Tooltip text={tab.tooltip}>
              <Tab
                selected={selected}
                setSelected={setSelected}
                disabled={disabled || tab.disabled}
                variant={variant}
                {...tab}
              />
            </Tooltip>
          ) : (
            <Tab
              selected={selected}
              setSelected={setSelected}
              disabled={disabled || tab.disabled}
              variant={variant}
              {...tab}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
};
