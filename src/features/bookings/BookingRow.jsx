import styled from "styled-components";
import { format, isToday } from "date-fns";

import Menus from "../../ui/Menus";
import Tag from "../../ui/Tag";
import Table from "../../ui/Table";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";

import { formatCurrency } from "../../utils/helpers";
import { formatDistanceFromNow } from "../../utils/helpers";
import { useNavigate } from "react-router-dom";
import { LuEye, LuFileOutput, LuFileInput, LuTrash } from "react-icons/lu";

import useCheckout from "../check-in-out/useCheckout";
import useDeleteBooking from "./useDeleteBooking";

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const Amount = styled.div`
  font-family: "Sono";
  font-weight: 500;
`;

function BookingRow({
  booking: {
    id: bookingId,
    created_at,
    startDate,
    endDate,
    numNights,
    numGuests,
    totalPrice,
    status,
    Guests: { fullName: guestName, email },
    Cabins: { name: cabinName },
  },
}) {
  // Hooks
  const { checkinout, isCheckingOut } = useCheckout();
  const { deleteABooking, isDeletingBooking } = useDeleteBooking();

  // Navigate
  const navigate = useNavigate();

  const statusToTagName = {
    unconfirmed: "blue",
    "checked-in": "green",
    "checked-out": "silver",
  };

  return (
    <Menus>
      <Table.Row>
        <Cabin>{cabinName}</Cabin>

        <Stacked>
          <span>{guestName}</span>
          <span>{email}</span>
        </Stacked>

        <Stacked>
          <span>
            {isToday(new Date(startDate))
              ? "Today"
              : formatDistanceFromNow(startDate)}{" "}
            &rarr; {numNights} night stay
          </span>
          <span>
            {format(new Date(startDate), "MMM dd yyyy")} &mdash;{" "}
            {format(new Date(endDate), "MMM dd yyyy")}
          </span>
        </Stacked>

        <Tag type={statusToTagName[status]}>{status?.replace("-", " ")}</Tag>

        <Amount>{formatCurrency(totalPrice)}</Amount>

        {/* Context menu */}

        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={bookingId} />

            <Menus.List id={bookingId}>
              <Menus.Button
                icon={<LuEye />}
                onClick={() => navigate(`/bookings/${bookingId}`)}
              >
                See Details
              </Menus.Button>

              {status === "unconfirmed" && (
                <Menus.Button
                  icon={<LuFileInput />}
                  onClick={() => navigate(`/checkin/${bookingId}`)}
                >
                  Check in
                </Menus.Button>
              )}

              {status === "checked-in" && (
                <Menus.Button
                  icon={<LuFileOutput />}
                  onClick={() => checkinout(bookingId)}
                >
                  Check out
                </Menus.Button>
              )}

              {/* Delete */}
              <Modal.Open opens="delete">
                <Menus.Button icon={<LuTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>
          </Menus.Menu>

          {/* Modal window */}
          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName="booking"
              onConfirm={() => deleteABooking(bookingId)}
              disabled={isDeletingBooking}
            />
          </Modal.Window>
        </Modal>
      </Table.Row>{" "}
    </Menus>
  );
}

export default BookingRow;
