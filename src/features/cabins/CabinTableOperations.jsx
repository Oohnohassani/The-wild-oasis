import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

export default function CabinTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterField="discount"
        options={[
          { value: "all", label: "All" },
          { value: "with-discount", label: "Discount" },
          { value: "no-discount", label: "No Discount" },
        ]}
      />

      <SortBy
        options={[
          {
            value: "name-asc",
            label: "Sort by name (A-Z)",
          },
          {
            value: "name-des",
            label: "Sort by name (Z-A)",
          },
          {
            value: "regularPrice-asc",
            label: "Sort by price (high)",
          },
          {
            value: "regularPrice-des",
            label: "Sort by price (low)",
          },
          {
            value: "maxCapacity-asc",
            label: "Sort by capacity (high)",
          },
          {
            value: "maxCapacity-des",
            label: "Sort by capacity (low)",
          },
        ]}
      />
    </TableOperations>
  );
}
