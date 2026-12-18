import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../services/apiAuth";

export function useUser() {
  const {
    data: user = {},
    isLoading,
    fetchStatus,
  } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  //   console.log(user?.role); // authenticated

  return {
    user,
    isLoading,
    fetchStatus, // idle, fetching
    isAuthenticated: user?.role === "authenticated",
  };
}
