import { getBookedDatesByCabinId, getCabin } from "@/app/_lib/data-service";

export async function GET(request, { params }) {
  const { cabinId } = params;
  try {
    const [cabin, bookedDates] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);
    return Response.json({ cabin, bookedDates });
  } catch {
    return Response.json({ message: "Cabin not fount" });
  }
}
//this route doesn't have html has json data
//File: app/api/users/[id]/route.js
//http://localhost:3000/api/cabins/90
//as fron end u can use this api
/* async function loadCabin(cabinId) {
  const res = await fetch(`/api/cabins/${cabinId}`);
  const data = await res.json();
  console.log(data);
  // { cabin: {...}, bookedDates: [...] }
}
 */
