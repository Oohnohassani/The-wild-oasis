import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins";

export function useCabins() {
  // React Query
  const {
    isLoading,
    error,
    data: cabins,
  } = useQuery({
    queryKey: ["cabins"], // Note: The `queryKey` can be a complex array or a simple sting array!
    queryFn: getCabins, // Note: This `queryFn` accepts a function that will return a promise i.e; async functions, the fetch api and supabase etc.
  });

  return { cabins, isLoading, error };
}
