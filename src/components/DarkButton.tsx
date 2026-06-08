"use client";

import Link from "next/link";

type Props = {
  label: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  className?: string;
};

export default function DarkButton({ label, href, onClick, className = "" }: Props) {
  const base =
    "inline-block bg-font-primary text-white font-bold text-sm tracking-widest px-14 py-4 transition-all duration-200 hover:bg-accent-main hover:-translate-y-0.5 cursor-pointer";

  if (href) {
    return (
      <Link href={href} className={`${base} ${className}`}>
        {label}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${className}`}>
      {label}
    </button>
  );
}