import { LuLogOut } from "react-icons/lu";
import ButtonIcon from "../../ui/ButtonIcon";
import { useLogout } from "./useLogout";
import SpinnerMini from "../../ui/SpinnerMini";

export default function Logout() {
  const { isLogingout, logout } = useLogout();

  return (
    <ButtonIcon disabled={isLogingout} onClick={logout}>
      {isLogingout ? <SpinnerMini /> : <LuLogOut />}
    </ButtonIcon>
  );
}
