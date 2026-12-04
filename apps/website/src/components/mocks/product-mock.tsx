import type { ProductSlug } from "@/lib/products";
import { Phone, Screen, SCREENS } from "@/components/field/phone";
import { CrmBoard } from "./crm-board";
import { OfficeRegister } from "./office-register";

/** The example screen for each product. */
export function ProductMock({ slug, className = "" }: { slug: ProductSlug; className?: string }) {
  if (slug === "field")
    return (
      <div className={`mx-auto w-full max-w-[300px] ${className}`}>
        <Phone>
          <Screen src={SCREENS.home.src} alt={SCREENS.home.alt} sizes="300px" />
        </Phone>
      </div>
    );
  if (slug === "crm")
    return (
      <div className={`w-full overflow-x-auto ${className}`}>
        <CrmBoard />
      </div>
    );
  return <OfficeRegister className={className} />;
}
