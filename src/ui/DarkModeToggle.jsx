import { LuMoon, LuSun } from "react-icons/lu";
import ButtonIcon from "./ButtonIcon";
import { useDarkMode } from "../context/DarkModeContext";

export default function DarkModeToggle() {
  const { isDarkMode, handleToggle } = useDarkMode();

  return (
    <ButtonIcon onClick={handleToggle}>
      {isDarkMode ? <LuSun /> : <LuMoon />}
    </ButtonIcon>
  );
}
