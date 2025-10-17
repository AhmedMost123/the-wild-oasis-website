import { Suspense } from "react";
import CabinList from "../_components/CabinList";
import Spinner from "../_components/Spinner";
import Filter from "../_components/Filter";
import ReservationReminder from "../_components/ReservationReminder";
//to make it refetch all the time
export const revalidate = 3600;
//export const revalidate = 15;
//0 to make it constantly refetching or 1hr to fetch from time to time depend on type of data
export const metadata = { title: "Cabins" };
//caching in development is completly turned off
//simulate production environment use build and start
//use this
//npm run build && npm run start
//or go to package.json and do this in scripts
//"prod":"next build && next start" then do npm run prod
//searchParams
export default function Page({ searchParams }) {
  // CHANGE
  //console.log(JSON.stringify(searchParams));
  // console.log(searchParams.capacity);
  const filter = searchParams?.capacity ?? "all";
  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>
      <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars. Enjoy nature&apos;s beauty in your own little
        home away from home. The perfect spot for a peaceful, calm vacation.
        Welcome to paradise.
      </p>
      <div className="flex justify-end mb-8">
        <Filter />
      </div>
      <Suspense fallback={<Spinner />} key={filter}>
        <CabinList filter={filter} />
        <ReservationReminder />
      </Suspense>
    </div>
  );
}
//key with suspense to make it work with changes
