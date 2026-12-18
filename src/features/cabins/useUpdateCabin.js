import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCapin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useUpdateCabin() {
  // React query
  const queryClient = useQueryClient();
  // 02. Update cabin
  const { mutate: updateCabinMutate, isPending: isEditing } = useMutation({
    mutationFn: function ({ update, file, id }) {
      return updateCapin(update, file, id);
    },
    onSuccess: function () {
      toast.success("Cabin was successfully updated ✌️🤪");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });

      //   reset({
      //     name: "",
      //     maxCapacity: "",
      //     regularPrice: "",
      //     discount: "",
      //     description: "",
      //     image: null,
      //   });
    },
    onError: function (error) {
      toast.error(error.message);
    },
  });

  return [updateCabinMutate, isEditing];
}
