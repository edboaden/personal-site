import { ReactNode } from "react";

export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-x-4 px-6 sm:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
