import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSettings } from "../../services/apiSettings";
import toast from "react-hot-toast";

export function useUpdateSettings() {
  const queryClient = useQueryClient();

  const { mutate: updatesettings, isPending: isUpdating } = useMutation({
    mutationFn: updateSettings,

    onSuccess: function () {
      toast.success("That's right, settings updated! 🥳");
      queryClient.invalidateQueries({
        queryKey: ["settings"],
      });
    },
  });

  return { updatesettings, isUpdating };
}
