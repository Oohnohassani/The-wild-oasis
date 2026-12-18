import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getBookingsAfterDate } from "../../services/apiBookings";
import { subDays } from "date-fns";

export default function useRecentBookings() {
  const [searchParams] = useSearchParams(); // 7, 30, 90 days

  const daysAgo = Number(searchParams.get?.("last")) || 7; // 7 days as a default.

  const date = subDays(new Date(), daysAgo).toISOString(); // Subtract days from today.

  const { data: recentBookings = [], isLoading } = useQuery({
    queryKey: ["bookings", daysAgo], // Note: unique key!
    queryFn: () => getBookingsAfterDate(date),
  });

  return { recentBookings, isLoading };
}
