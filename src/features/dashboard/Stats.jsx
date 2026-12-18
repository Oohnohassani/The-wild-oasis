import {
  LuBanknote,
  LuBriefcase,
  LuCalendar,
  LuChartArea,
} from "react-icons/lu";
import Stat from "./Stat";
import { formatCurrency } from "../../utils/helpers";

export default function Stats({
  bookings,
  confirmedStays,
  numOfDays,
  totalCabins,
}) {
  // 1. Num of bookings
  const numBookings = bookings?.length;

  // 2. Num of sales
  const sales = bookings?.reduce((acc, curr) => acc + curr.totalPrice, 0);

  // 3. Stays
  const stays = confirmedStays?.length;

  // 4. Occupancy rate
  const occupancyRate =
    confirmedStays?.reduce((acc, curr) => acc + curr.numNights, 0) /
    (numOfDays * totalCabins);

  return (
    <>
      <Stat
        title="Bookings"
        value={numBookings}
        icon={<LuBriefcase />}
        color="blue"
      />
      <Stat
        title="Sales"
        value={formatCurrency(sales)}
        icon={<LuBanknote />}
        color="green"
      />
      <Stat
        title="Check-ins"
        value={stays}
        icon={<LuCalendar />}
        color="indigo"
      />
      <Stat
        title="Occupancy rate"
        value={Math.round(occupancyRate * 100) + "%"}
        icon={<LuChartArea />}
        color="yellow"
      />
    </>
  );
}
