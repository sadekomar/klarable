import Image from "next/image";
import { src, type Crop, type Photo } from "@/lib/photos";

const RATIO: Record<Crop, string> = { "3x2": "aspect-[3/2]", "4x3": "aspect-[4/3]", "4x5": "aspect-[4/5]" };

/** A framed photo with its credit line under it (photography/README.md: CC BY and BY-SA need the credit
 *  where the photo appears). Text never sits on the photo. */
export function CreditedPhoto({
  photo,
  crop,
  sizes,
  priority = false,
  className = "",
}: {
  photo: Photo;
  crop: Crop;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`flex flex-col gap-2 ${className}`}>
      <div className={`relative overflow-hidden rounded-xl bg-ground-2 ${RATIO[crop]}`}>
        <Image src={src(photo, crop)} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      <figcaption className="text-caption text-text-2">
        <PhotoCredit photo={photo} />
      </figcaption>
    </figure>
  );
}

/** The credit line, verbatim from photography/CREDITS.md, with a link to the licence. */
export function PhotoCredit({ photo }: { photo: Photo }) {
  return (
    <>
      {photo.credit}{" "}
      <a href={photo.licence.url} className="text-link underline underline-offset-2" rel="license noreferrer">
        Licence: {photo.licence.name}
      </a>
    </>
  );
}
