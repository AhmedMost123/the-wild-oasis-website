"use server";
//use server actions as action of form
const regex = /^[a-zA-Z0-9]{6,12}$/;
import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { getBookings } from "./data-service";
import { redirect } from "next/navigation";
export async function updateBooking(formData) {
  /*  formData here is not a plain JavaScript object.

It is an instance of the FormData Web API class.

This class is designed for working with HTML forms (<form>...</form>), and it’s more like a special map-like object than a normal object. */
  const bookingId = Number(formData.get("bookingId"));
  //1) Authentication
  const session = await auth();
  if (!session) throw new Error("you must be logged in");
  //to prevent anyone from deleting the reservation
  //2) Authorization
  const guestBookings = await getBookings(session.user.guestId);
  const guestbookingIds = guestBookings.map((booking) => booking.id);
  if (!guestbookingIds.includes(bookingId))
    throw new Error("You are not allowed to update this booking");
  //3) Building update data
  const updateData = {
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 1000),
  };
  //slice is used for protection
  //4) Mutation
  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", bookingId)
    .select()
    .single();
  // 5) Error handling
  if (error) throw new Error("Booking could not be updated");
  // 6) Revalidation
  revalidatePath(`/account/reservations/${bookingId}`);
  revalidatePath("/account/reservations");
  // 7) Redirecting
  redirect("/account/reservations");
}
export async function updateGuest(formData) {
  const session = await auth();
  if (!session) throw new Error("you must be logged in");
  const nationalID = formData.get("nationalID");
  const [nationality, countryFlag] = formData.get("nationality").split("%");
  if (!regex.test(nationalID))
    throw new Error("Please provide a valid national ID");

  const updateData = { nationality, countryFlag, nationalID };
  const { data, error } = await supabase
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId);
  if (error) {
    throw new Error("Guest could not be updated");
  }
  revalidatePath("/account/profile");
}

export async function createBooking(bookingData, formData) {
  const session = await auth();
  if (!session) throw new Error("you must be logged in");
  //to not use get('')
  /* const x= Object.entries(formData.entries()); */
  //explore zod liberary to validate form
  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };
  console.log(newBooking);
  const { error } = await supabase.from("bookings").insert([newBooking]);

  if (error) throw new Error("Booking could not be created");

  revalidatePath(`/cabins/${bookingData.cabinId}`);
  redirect("/cabins/thankyou");
}

export async function deleteBooking(bookingId) {
  // throw new Error();
  //to prevent anyone from deleting the reservation
  const session = await auth();
  if (!session) throw new Error("you must be logged in");
  const guestBookings = await getBookings(session.user.guestId);
  const guestbookingIds = guestBookings.map((booking) => booking.id);
  if (!guestbookingIds.includes(bookingId))
    throw new Error("You are not allowed to delete this booking");
  //
  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) throw new Error("Booking could not be deleted");
  revalidatePath("/account/reservations");
}

//for manual refetching data and update cache
export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}
//server actions can be called in client comp.
export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
