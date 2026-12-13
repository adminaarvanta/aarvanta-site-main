import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

export const cxSans = Geist({
  variable: "--font-cx-sans",
  subsets: ["latin"],
  display: "swap",
});

export const cxMono = Geist_Mono({
  variable: "--font-cx-mono",
  subsets: ["latin"],
  display: "swap",
});

export const cxSerif = Instrument_Serif({
  variable: "--font-cx-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const cxFontVars = `${cxSans.variable} ${cxMono.variable} ${cxSerif.variable}`;
