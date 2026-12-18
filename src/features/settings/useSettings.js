import { useQuery } from "@tanstack/react-query";
import { getSettings } from "../../services/apiSettings";

export function useSettings() {
  const { data: settings = {}, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: getSettings,
  });

  // const settings = data || {}

  return { settings, isLoading };
}
