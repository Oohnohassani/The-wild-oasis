import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabinCopy } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useCopyCabin() {
  const queryClient = useQueryClient();

  const { mutate: createCopyMutate, isPending: isCopying } = useMutation({
    mutationFn: createCabinCopy,

    onSuccess: function () {
      toast.success("The cabin was duplicated 🫰😅");

      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });
    },
  });

  return { createCopyMutate, isCopying };
}
