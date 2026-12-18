import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: checkin, isPending: isCheckingIn } = useMutation({
    mutationFn: function ({ id, breakfast }) {
      return updateBooking(id, {
        status: "checked-in",
        isPaid: true,
        ...breakfast,
      });
    },

    onSuccess: function (data) {
      toast.success(`Checked in guest number ${data.id} successfully!`);

      queryClient.invalidateQueries({ active: true });

      navigate("/");
    },

    onError: function () {
      toast.error("Could not checkin this guest. Please confirm the guest.");
    },
  });

  return { checkin, isCheckingIn };
}
