import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:"Konstitutsiya — O‘zbekiston Respublikasi",
  description:"O‘zbekiston Respublikasi Konstitutsiyasini sodda va tushunarli shaklda o‘rganish platformasi. Loyiha muallifi Komilov Muhammadumar.",
  icons:{icon:"/favicon.svg"}
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="uz"><body>{children}</body></html>;
}
