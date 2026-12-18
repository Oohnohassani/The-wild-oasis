import { useSearchParams } from "react-router-dom";
import Select from "./Select";

export default function SortBy({ options }) {
  // Url state
  const [searchParams, setSearchParams] = useSearchParams();

  // Current sort value
  const currSortValue = searchParams.get("sortBy") || "name-asc";

  // Handlers
  function handleOnChange(e) {
    // 01. Update state
    searchParams.set("sortBy", e.target.value);

    // 02. Update url
    setSearchParams(searchParams);
  }

  return (
    <Select
      options={options}
      value={currSortValue}
      onChange={handleOnChange}
      type="white"
    />
  );
}
