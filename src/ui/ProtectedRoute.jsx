import { useNavigate } from "react-router-dom";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";
import styled from "styled-components";
import { useEffect } from "react";

const FullPage = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--color-grey-50);
`;

export default function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  // 01. Load the authenticated user
  const { isLoading, fetchStatus, isAuthenticated } = useUser();

  // 03. if NO authenticated user, redirect to /login

  // if (!isAuthenticated) return <Navigate to="login" />;

  useEffect(
    function () {
      if (!isAuthenticated && !isLoading && fetchStatus !== "fetching")
        navigate("/login");
    },
    [isAuthenticated, isLoading, fetchStatus, navigate],
  ); // Note: Calling `navigate` inside a callback or a `useEffect` hook ensures that it is executed after the component has been rendered and any necessary state updates have been applied. Fetch whenever user changes

  // 02. Show a loading spinner while loading
  if (isLoading)
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );

  // 04. If there's an authenticated user, render app
  if (isAuthenticated) return children;
}
