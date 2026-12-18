import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getStaysAfterDate } from "../../services/apiBookings";
import { subDays } from "date-fns";

export default function useRecentStays() {
  const [searchParams] = useSearchParams(); // 7, 30, 90 days

  const daysAgo = Number(searchParams.get?.("last")) || 7; // 7 days as a default.

  const date = subDays(new Date(), daysAgo).toISOString(); // Subtract days from today.

  const { data: recentStays = [], isLoading } = useQuery({
    queryKey: ["stays", daysAgo], // Note: unique key!
    queryFn: () => getStaysAfterDate(date),
  });

  // Calculate confirmed stays as well
  const confirmedStays = recentStays?.filter(
    (stay) => stay.status === "checked-in" || stay.status === "checked-out",
  );

  return { recentStays, isLoading, confirmedStays, daysAgo };
}
