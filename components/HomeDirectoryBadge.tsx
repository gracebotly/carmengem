"use client";

import { usePathname } from "next/navigation";

export default function HomeDirectoryBadge() {
  const pathname = usePathname();

  if (pathname !== "/") return null;

  return (
    <a
      href="https://www.eurogirlsescort.com"
      target="_blank"
      rel="noopener noreferrer"
      title="EuroGirlsEscort.com"
      className="inline-flex w-32 max-w-full opacity-80 transition-opacity hover:opacity-100"
    >
      {/* Use the directory's official badge URL directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://www.eurogirlsescort.com/dist/images/banners/230X168.jpg"
        alt="EuroGirlsEscort.com"
        title="EuroGirlsEscort.com"
        width={230}
        height={168}
        loading="lazy"
        className="h-auto w-full"
      />
    </a>
  );
}
