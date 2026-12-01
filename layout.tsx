import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
export const metadata: Metadata = {
  title: "Worldly News — News from Everywhere",
  description: "Independent global news, international reporting and perspectives from around the world."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><Header/><div className="breaking"><div className="wrap">BREAKING NEWS &nbsp; | &nbsp; Global headlines, verified reporting and perspectives from everywhere</div></div>{children}<footer className="footer"><div className="wrap">© {new Date().getFullYear()} Worldly News · Independent global perspectives · Verify every story at its source</div></footer></body></html>;
}
