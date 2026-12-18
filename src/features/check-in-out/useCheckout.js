import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateBooking } from "../../services/apiBookings";

export default function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkinout, isPending: isCheckingOut } = useMutation({
    mutationFn: function (id) {
      return updateBooking(id, {
        status: "checked-out",
      });
    },

    onSuccess: function (data) {
      toast.success(`Checked out guest number ${data.id} successfully!`);

      queryClient.invalidateQueries({ active: true });
    },

    onError: function () {
      toast.error("Could not checkout this guest. Please confirm the guest.");
    },
  });

  return { checkinout, isCheckingOut };
}
