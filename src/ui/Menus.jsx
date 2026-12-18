import { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { LuEllipsisVertical } from "react-icons/lu";
import styled from "styled-components";
import { useOutsideClick } from "../hooks/useOutsideClick";

const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul`
  position: fixed;

  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);

  right: ${(props) => props.position.x}px;
  top: ${(props) => props.position.y}px;
`;

const StyledButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }
`;

// Context
const MenusContext = createContext();

export default function Menus({ children }) {
  // State
  const [openId, setOpenId] = useState("");
  const [position, setPostion] = useState({});

  // Handlers
  const open = setOpenId;

  function close() {
    setOpenId("");
  }

  return (
    <MenusContext.Provider
      value={{ openId, open, close, position, setPostion }}
    >
      {children}
    </MenusContext.Provider>
  );
}

// Child components
function Toggle({ id }) {
  // Consume context
  const { openId, open, close, setPostion } = useContext(MenusContext);

  // Handlers
  function handleClick(e) {
    e.stopPropagation();

    const rect = e.target.closest("button").getBoundingClientRect();

    setPostion({
      x: window.innerWidth - rect.width - rect.x,
      y: rect.y + rect.height + 8,
    });

    // console.log(rect);

    openId === "" || openId !== id ? open(id) : close();
  }

  return (
    <StyledToggle onClick={(e) => handleClick(e)}>
      <LuEllipsisVertical />
    </StyledToggle>
  );
}

function List({ id, children }) {
  // Consume context
  const { openId, close, position } = useContext(MenusContext);

  // Hooks
  const { windowRef } = useOutsideClick(close, false); // Note: If we don't set the capturing phase to `false`, it immediately opens the menu back after closing it...

  if (openId !== id) return null;

  return createPortal(
    <StyledList ref={windowRef} position={position}>
      {children}
    </StyledList>,
    document.body,
  );
}

function Button({ icon, onClick, children }) {
  // Consume context
  const { close } = useContext(MenusContext);

  function handleClick() {
    onClick?.();
    close();
  }

  return (
    <li>
      <StyledButton onClick={handleClick}>
        {icon} <span>{children}</span>
      </StyledButton>
    </li>
  );
}

// Attach
Menus.Menu = Menu;
Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;
