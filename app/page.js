import Link from "next/link";
import Navigation from "./_components/Navigation";
import Image from "next/image";
import bg from "@/public/bg.png";
//you can change project images by mdjourny or any Ai
function page() {
  return (
    <main className="mt-24">
      <Image
        src={bg}
        fill
        placeholder="blur"
        alt="Mountains and forests with two cabins"
        className="object-cover object-top"
        quality={80}
      />

      <div className="relative z-10 text-center">
        <h1 className="text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Welcome to paradise.
        </h1>
        <Link
          href="/cabins"
          className="bg-accent-500 px-8 py-6 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
        >
          Explore luxury cabins
        </Link>
      </div>
    </main>
  );
}
//link apply optimization techneqs
//1.pre fetch all routes
//2. each page downloaded seprately as a shunk
//3. each page u visited will be cached in the browser
//4.
export default page;
