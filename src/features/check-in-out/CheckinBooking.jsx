import styled from "styled-components";
import BookingDataBox from "../../features/bookings/BookingDataBox";

import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";
import Spinner from "../../ui/Spinner";
import Checkbox from "../../ui/Checkbox";

import { useMoveBack } from "../../hooks/useMoveBack";
import useBooking from "../bookings/useBooking";
import { useEffect, useState } from "react";
import { formatCurrency } from "../../utils/helpers";
import useCheckin from "./useCheckin";
import { useSettings } from "../settings/useSettings";

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  // State
  const [confirmed, setConfirmed] = useState(false);
  const [breakfast, setBreakfast] = useState(false);

  // Hooks
  const { booking = [], isLoading } = useBooking();
  const { checkin, isCheckingIn } = useCheckin();
  const { settings, isLoading: isLoadingSettings } = useSettings();

  // Destructuring
  const {
    id: bookingId,
    Guests,
    totalPrice,
    numGuests,
    hasBreakfast,
    numNights,
  } = booking;

  const { breakfastPrice } = settings;

  // Effect
  useEffect(() => {
    setConfirmed(booking?.isPaid);

    if (hasBreakfast) setBreakfast(true);
  }, [booking, hasBreakfast]);

  const moveBack = useMoveBack();

  const totalBreakfastPrice = breakfastPrice * numGuests * numNights;

  // Handlers
  function handleCheckin() {
    if (!confirmed) return;

    if (!hasBreakfast) {
      checkin({
        id: bookingId,
        breakfast: {
          hasBreakfast: true,
          extrasPrice: totalBreakfastPrice,
          totalPrice: totalPrice + totalBreakfastPrice,
        },
      });
    } else {
      checkin({ id: bookingId, breakfast: {} });
    }
  }

  if (isLoading || isLoadingSettings) return <Spinner />;

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Check in booking #{bookingId}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      <Box>
        <Checkbox
          id="breakfast"
          checked={breakfast}
          onChange={() => {
            setBreakfast((prev) => !prev);
            setConfirmed(false);
          }}
        >
          Add breakfast for {formatCurrency(totalBreakfastPrice)}?
        </Checkbox>
      </Box>

      <Box>
        <Checkbox
          id="checkin"
          checked={confirmed}
          onChange={() => setConfirmed((prev) => !prev)}
          disabled={confirmed || isCheckingIn}
        >
          I can confirm that {Guests.fullName} has paid the total amount of{" "}
          {formatCurrency(
            breakfast ? totalPrice + totalBreakfastPrice : totalPrice,
          )}{" "}
          {breakfast &&
            `which is (${formatCurrency(totalBreakfastPrice)} +
          ${formatCurrency(totalPrice)})`}
        </Checkbox>
      </Box>

      <ButtonGroup>
        <Button
          disabled={confirmed === false || isCheckingIn}
          onClick={handleCheckin}
        >
          Check in booking #{bookingId}
        </Button>
        <Button variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
