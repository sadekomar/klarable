import type { Metadata } from "next";
import { PHOTOS } from "@/lib/photos";

export const metadata: Metadata = { title: "Photo credits" };

// Every photo on the site with its credit line (photography/CREDITS.md). Share-alike photos: the graded files
// are offered under the same licence.
export default function CreditsPage() {
  return (
    <section className="mx-auto max-w-container px-(--gutter) py-(--section-md)">
      <h1 className="font-display text-h1">Photo credits</h1>
      <p className="mt-4 text-lead text-text-2">
        The photos on this site are real, licensed photographs from Wikimedia Commons, graded and cropped by Klarable.
        Where a photo is under a share-alike licence, our graded file is offered under the same licence.
      </p>
      <ul className="mt-12 flex flex-col">
        {Object.values(PHOTOS).map((p) => (
          <li key={p.id} className="grid gap-2 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-8">
            <p className="text-ui-lg">{p.place}</p>
            <div className="flex flex-col gap-2">
              <p className="text-body">{p.credit}</p>
              <p className="text-ui text-text-2">
                Licence:{" "}
                <a href={p.licence.url} className="text-link underline underline-offset-2" rel="license noreferrer">
                  {p.licence.name}
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
