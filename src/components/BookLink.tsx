"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { BOOKING_URL } from "@/lib/site";

/** "Book a call" button: online booking when configured, contact form otherwise. */
export default function BookLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (BOOKING_URL) {
    return (
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href="/contact" className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
