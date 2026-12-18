import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { NUM_OF_RESULTS_PER_PAGE } from "../../utils/config";

export default function useBookings() {
  // 00. Search params
  const [searchParams] = useSearchParams();

  // Query client
  const queryClient = useQueryClient();

  // 001. Filter
  const filterValue = searchParams?.get("status") || "all";
  // console.log(filterValue);

  // filterValue === "all" ? null : filterValue;

  const filter = { field: "status", value: filterValue, method: "eq" }; // method = 'gt', 'gte', 'lt, 'lte', 'eq'

  // 002. Sort
  const sortValue = searchParams.get("sortBy") || "startDate-desc";
  const [sortField, direction] = sortValue.split("-");
  const sort = { sortField, direction }; // {...}

  // 003. Pagination
  const page = searchParams.get("page");
  const currentPage = page ? Number(page) : 1;
  // console.log(currentPage);

  // 004. React query
  const {
    // data: { data: bookingsData , count } = {}, // data: { data: [], count: 20 }  This works too.
    data: bookingsData, // data: { data: [], count: 20 }
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings", filterValue, sortValue, currentPage],
    queryFn: () =>
      getBookings({ filter: filter, sort: sort, page: currentPage }), // Note: It takes an object as params!
  });

  // Destructure
  const bookings = bookingsData?.data ?? []; // Fallback array!
  const count = bookingsData?.count ?? 0; // Fallback count.

  // 005. Pre-fetching
  const totalPages = Math.ceil(count / NUM_OF_RESULTS_PER_PAGE);

  // If we are NOT on the last page
  if (currentPage < totalPages)
    queryClient.prefetchQuery({
      queryKey: ["bookings", filterValue, sortValue, currentPage + 1],
      queryFn: () =>
        getBookings({ filter: filter, sort: sort, page: currentPage + 1 }),
    });

  // If we are NOT on the first page
  if (currentPage > 1)
    queryClient.prefetchQuery({
      queryKey: ["bookings", filterValue, sortValue, currentPage - 1],
      queryFn: () =>
        getBookings({ filter: filter, sort: sort, page: currentPage - 1 }),
    });

  return { bookings, isLoading, error, count };
}
