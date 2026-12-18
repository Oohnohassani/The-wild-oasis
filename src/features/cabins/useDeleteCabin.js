import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useDeleteCabin() {
  // Invalidate the queries from the query client
  const client = useQueryClient();

  // Delete cabin by it's `id`
  const { mutate: deleteMutate, isPending: isDeleting } = useMutation({
    // 001. Delete
    mutationFn: function (id) {
      return deleteCabin(id); // update remote state i.e; supabase.
    },

    // 002. Keep the state in sync after mutation (deleting)
    onSuccess: function () {
      toast.success("Cabin deleted 🥳");
      client.invalidateQueries({
        queryKey: ["cabins"], // Note: the ssame query that was mutated(updated) i.e; cabins with small 'c' and not the one of supabase!
      });
    },

    // 003. If there's error in deleting the cabin
    onError: function (err) {
      toast.error(err.message);
    },
  });

  return { deleteMutate, isDeleting };
}
