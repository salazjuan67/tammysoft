import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MobileEntityCardProps {
  title: ReactNode;
  badge?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
  onClick?: () => void;
}

/** Card row for mobile lists (pair with hidden md:block tables). */
export function MobileEntityCard({
  title,
  badge,
  meta,
  children,
  actions,
  className,
  onClick,
}: MobileEntityCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-4 shadow-sm space-y-3",
        onClick && "cursor-pointer active:bg-gray-50",
        className
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-gray-900 text-[15px] leading-snug break-words">
            {title}
          </div>
          {meta && <div className="mt-1 text-sm text-gray-500 space-y-0.5">{meta}</div>}
        </div>
        {badge && <div className="shrink-0">{badge}</div>}
      </div>
      {children && <div className="text-sm text-gray-700">{children}</div>}
      {actions && (
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100">
          {actions}
        </div>
      )}
    </div>
  );
}

export function MobileCardList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("md:hidden space-y-3", className)}>{children}</div>;
}

/** Hide on mobile, show table wrapper on md+. */
export function DesktopOnlyTable({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("hidden md:block overflow-x-auto", className)}>{children}</div>;
}
