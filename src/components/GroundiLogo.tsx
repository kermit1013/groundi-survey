"use client";

import Image from "next/image";

export default function GroundiLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/groundi-logo.svg"
      alt="Groundi"
      width={130}
      height={34}
      className={className}
      priority
    />
  );
}
