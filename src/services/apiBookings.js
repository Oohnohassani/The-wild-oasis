import supabase from "./supabase";
import { getToday } from "../utils/helpers";
import { NUM_OF_RESULTS_PER_PAGE } from "../utils/config";

export async function getBookings({ filter, sort, page }) {
  if (!filter) return;

  const { field, value, method } = filter;
  const { sortField, direction } = sort; // ''
  // console.log(sortField);

  // 000. QUERY
  let query = supabase.from("Bookings").select(
    `id,created_at,startDate,endDate,numNights,numGuests,totalPrice,status,
    Cabins(name), 
    Guests(fullName, email)`,
    { count: "exact" }, // Note: The length of the bookings array!
  );

  // 001. FILTER
  if (value !== "all") {
    // query = query.eq(field, value); // Filter
    query = query[method || "eq"](field, value); // Advanced Filter with bracket [] notation
  }

  // 002. SORT
  if (sortField) {
    query = query.order(sortField, {
      ascending: direction === "asc" ? true : false,
    });
  }

  // 003. PAGINATION
  if (page) {
    const from = (page - 1) * NUM_OF_RESULTS_PER_PAGE; // (1 - 1) * 10 = 0, 10, 20 etc.
    const to = from + (NUM_OF_RESULTS_PER_PAGE - 1); // 0 + (10 - 1) = 9, 19, 29 etc.
    query = query.range(from, to); // 0 - 9, 10 - 19, 20 - 29 etc.
  }

  const { data, error, count } = await query; // Note: The count is also accessed here!

  if (error) {
    console.error(error);
    throw new Error("Booking could not borderBottom:  loaded");
  }

  // console.log(data);

  return { data, count }; // Note: Return an object of both data and count!
}

export async function getBooking(id) {
  const { data, error } = await supabase
    .from("Bookings")
    .select("*, Cabins(*), Guests(*)")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking not found");
  }

  // console.log(data);

  return data;
}

// Returns all BOOKINGS that are were created after the given date. Useful to get bookings created in the last 30 days, for example.
export async function getBookingsAfterDate(date) {
  const { data, error } = await supabase
    .from("Bookings")
    .select("created_at, totalPrice, extrasPrice")
    .gte("created_at", date)
    .lte("created_at", getToday({ end: true }));

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

// Returns all STAYS that are were created after the given date
export async function getStaysAfterDate(date) {
  const { data, error } = await supabase
    .from("Bookings")
    // .select('*')
    .select("*, Guests(fullName)")
    .gte("startDate", date)
    .lte("startDate", getToday());

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

// Activity means that there is a check in or a check out today
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from("Bookings")
    .select(`*, Guests(fullName, nationality, countryFlag)`)
    .or(
      `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`,
    )
    .order("created_at");

  // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bookings ever created
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

export async function updateBooking(id, update) {
  // console.log(id, update);
  const { data, error } = await supabase
    .from("Bookings")
    .update(update)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

export async function deleteBooking(id) {
  // console.log("API: ", id);

  // REMEMBER RLS POLICIES
  const { data, error } = await supabase
    .from("Bookings")
    .delete()
    .eq("id", id)
    .select() // Note: returns array [{...}]
    .single(); // Note: returns single object {...}

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }

  // return id; // Note: If we don't need the entire data, we can just return the `id` alone.

  return data;
}
