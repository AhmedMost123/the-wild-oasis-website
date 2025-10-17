import Cabin from "@/app/_components/Cabin";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { Suspense } from "react";

/* export const metadata = {
  title: "Cabin",
}; */
//way to generate title dynamically
export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId);
  return { title: `Cabin ${name}` };
}

//use it if you have a finite cabin segments better for performance
//or use it to deploy it as static site generation(SSG)
//also u will get error on npm run build if u have dynamic
export async function generateStaticParams() {
  const cabins = await getCabins();
  const ids = cabins.map((cabin) => ({ cabinId: String(cabin.id) }));
  return ids;
}
//it easier to export static
//to export static with images use img tag or
//use custome image loader cloudinary
//https://cloudinary.com/
//search
//next js static export-useing app router
//instead of all of this use partial re rendering
//cookies parts needs to be dynamic
//put most of dynamic parts in suspense
export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin} />
      <div>
        <h2 className="text-5xl font-semibold text-center">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
