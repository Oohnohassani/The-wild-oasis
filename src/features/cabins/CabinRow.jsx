import styled from "styled-components";
import { formatCurrency } from "../../utils/helpers";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { deleteCabin } from "../../services/apiCabins";
// import toast from "react-hot-toast";
// import { useState } from "react";
import CreateCabinForm from "./CreateCabinForm";
import { useDeleteCabin } from "./useDeleteCabin";
import { LuPenTool, LuStickyNote, LuTrash2 } from "react-icons/lu";
import { useCopyCabin } from "./useCopyCabin";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Menus from "../../ui/Menus";

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

function CabinRow({ cabin }) {
  // State 🧠
  // const [show, setShow] = useState(false);

  // Hooks 🪝
  const { deleteMutate, isDeleting } = useDeleteCabin();
  const { createCopyMutate, isCopying } = useCopyCabin();

  // Destructure
  const {
    id: cabinId,
    name,
    regularPrice,
    discount,
    maxCapacity,
    image,
    description,
  } = cabin;

  // Handlers
  function handleDuplicate() {
    console.log("Duplicating...");

    // Duplicate a cabin
    createCopyMutate(
      {
        name: `Copy of ${name}`,
        regularPrice,
        discount,
        maxCapacity,
        image,
        description,
      },
      {
        onSuccess: function (data) {
          console.log("Copy: ", data);
        },
      },
    );
  }

  return (
    <>
      <Menus>
        <TableRow role="row">
          <Img src={image} />
          <Cabin>{name}</Cabin>
          <div>{maxCapacity} guests</div>
          <Price>{formatCurrency(regularPrice)}</Price>
          <Discount>{formatCurrency(discount)}</Discount>
          <div>
            {/* <button onClick={() => handleDuplicate()}>
              <LuStickyNote />
            </button> */}

            <Modal>
              {/* Menus */}
              <Menus.Menu>
                <Menus.Toggle id={cabinId} />

                <Menus.List id={cabinId}>
                  <Menus.Button
                    icon={<LuStickyNote />}
                    onClick={() => handleDuplicate()}
                    disabled={isCopying}
                  >
                    Duplicate
                  </Menus.Button>

                  {/* <Menus.Button icon={<LuPenTool />}>Edit</Menus.Button> */}

                  <Modal.Open opens="edit-form">
                    <Menus.Button icon={<LuPenTool />}>Edit</Menus.Button>
                  </Modal.Open>

                  {/* <Menus.Button icon={<LuTrash2 />}>Delete</Menus.Button> */}

                  <Modal.Open opens="delete">
                    <Menus.Button icon={<LuTrash2 />}>Delete</Menus.Button>
                  </Modal.Open>
                </Menus.List>

                <Modal.Window name="edit-form">
                  <CreateCabinForm editCabin={cabin} />
                </Modal.Window>

                <Modal.Window name="delete">
                  <ConfirmDelete
                    resourceName="cabin"
                    onConfirm={() => deleteMutate(cabinId)}
                    disabled={isDeleting}
                  />
                </Modal.Window>
              </Menus.Menu>
            </Modal>
          </div>
        </TableRow>
      </Menus>
    </>
  );
}

export default CabinRow;
