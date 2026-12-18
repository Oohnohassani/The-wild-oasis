import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCabin } from "../../services/apiCabins";

export function useCreateCabin() {
  // React query
  const queryClient = useQueryClient();

  // 01. Create cabin
  const { mutate: createCabinMutate, isPending: isCreating } = useMutation({
    mutationFn: function (newCabin) {
      // Destructure the object
      const cabin = newCabin?.cabin;
      const file = newCabin?.file;

      // Send it to supabase
      return createCabin(cabin, file);
    },

    onSuccess: function () {
      toast.success("A new cabin was created 🥳");

      // Invalidation
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });

      // Reset form fields after success notification
      //   reset();
    },

    onError: function (error) {
      toast.error(error.message);
    },
  });

  return { createCabinMutate, isCreating };
}
