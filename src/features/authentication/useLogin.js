import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: login, isPending: isLoading } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (data) => {
      // console.log("The data is: ", data.user);
      toast.success(`Welcome back ${data?.user?.email} again!`);
      navigate("/dashboard", { replace: true });

      // Store user login credentials to the cache
      queryClient.setQueryData(["user"], data?.user);
    },
    onError: (error) => {
      console.error(error.message);
      toast.error("Please check your email and password again.");
    },
  });

  return { login, isLoading };
}
