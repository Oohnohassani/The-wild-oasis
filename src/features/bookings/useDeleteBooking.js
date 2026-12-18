import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteBooking } from "../../services/apiBookings";

export default function useDeleteBooking() {
  const queryClient = useQueryClient();

  const { mutate: deleteABooking, isPending: isDeletingBooking } = useMutation({
    mutationFn: (id) => {
      return deleteBooking(id);
    },
    onSuccess: function (data) {
      toast.success(
        `Deleting booking of guest number ${data?.id} successfully!`,
      );

      queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },

    onError: function () {
      toast.error("Could not delete this booking. Please confirm the guest.");
    },
  });

  return { deleteABooking, isDeletingBooking };
}
