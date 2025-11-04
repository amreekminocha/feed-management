import type { FC, ReactNode } from "react";

interface CardWrapperProps {
  children: ReactNode;
  className?: string;
}

const CardWrapper: FC<CardWrapperProps> = ({ children, className = "" }) => {
  return (
    <div className={`bg-gray-100 rounded-3xl ${className}`}>{children}</div>
  );
};

export default CardWrapper;
