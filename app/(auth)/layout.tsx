import Image from "next/image";
import Link from "next/link";
import { FerrisWheel } from "lucide-react";
import { HERO_IMAGE } from "@/lib/home-images";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#232323] px-4 py-12">
      <Image src={HERO_IMAGE} alt="" fill loading="eager" unoptimized className="object-cover" />
      <div className="relative flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="flex items-center justify-center gap-2 font-heading text-2xl font-bold text-white">
          <FerrisWheel className="size-8 text-[#41a451]" />
          Monte Mayor
        </Link>
        {children}
      </div>
    </main>
  );
}
