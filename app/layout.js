import Logo from "./_components/Logo";
import Navigation from "./_components/Navigation";
//this part to change font of site just add it to a
//className of body
import { Josefin_Sans } from "next/font/google";
const Josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

import "./_styles/globals.css";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";
//children is the current page being rendered
export const metadata = {
  title: {
    template: "%s The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Luxurious cabin hotel loacted in the heart of the Itailan Dolomites surrounded by beautiful mountains and dark forests",
};
//search engine optimization
//description for SEO
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${Josefin.className} bg-primary-950 antialiased text-primary-100 min-h-screen flex flex-col`}
      >
        <Header />
        <div className="flex-1 bg-primary-950 px-8 py-12 grid">
          <main className="max-w-7xl mx-auto w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
``;
