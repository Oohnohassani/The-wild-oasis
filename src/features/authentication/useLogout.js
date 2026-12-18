import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout as logoutApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending: isLogingout } = useMutation({
    mutationFn: logoutApi,

    onSuccess: () => {
      navigate("/login", { replace: true });
      toast.success("You've successfully logged out! ");

      // Note: Clear all queries including the user from the client!
      queryClient.removeQueries();
    },

    onError: (error) => {
      console.error(error.message);
      toast.error(error.message);
    },
  });

  return { logout, isLogingout };
}
