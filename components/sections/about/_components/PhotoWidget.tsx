import Image from "next/image";
import { profile } from "@/constant";
import { Widget } from "@/components/common/widget";

export const PhotoWidget = ({ className }: { className?: string }) => (
  <Widget className={className}>
    <div className="absolute inset-x-0 top-6 bottom-0 overflow-hidden rounded-b-[27px]">
      <Image
        src="/images/me-cutout.webp"
        alt={profile.name.full}
        fill
        className="object-cover object-top"
        sizes="(min-width: 1024px) 260px, 50vw"
      />
    </div>
  </Widget>
);
