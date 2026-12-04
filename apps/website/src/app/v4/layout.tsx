import type { Metadata } from "next";
import { Footer, Header, WallProvider } from "@/components/v4/foundation";

// /v4: the combined home page while it is built (docs/landing/design/v4/PAGE.md). Its own header and footer, the
// v4 tokens (scoped to .v4) and the wall context. Not indexed until it replaces /.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function V4Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="v4" data-v4="">
      <WallProvider>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </WallProvider>
    </div>
  );
}
