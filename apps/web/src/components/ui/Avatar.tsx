import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

export function Avatar({ name = "Shamshodbek" }: { name?: string }) {
  const imagePath = path.join(process.cwd(), "public", "images", "avatar.webp");
  const hasImage = fs.existsSync(imagePath);

  if (hasImage) {
    return (
      <Image
        src="/images/avatar.webp"
        alt={name}
        width={112}
        height={112}
        priority
        className="h-24 w-24 rounded-full border border-border object-cover"
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      aria-label={name}
      className="flex h-24 w-24 items-center justify-center rounded-full border border-border bg-surface font-serif text-2xl font-medium text-accent"
    >
      {initials}
    </div>
  );
}
