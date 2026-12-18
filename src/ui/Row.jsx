import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;

  ${(props) =>
    props.type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    `}

  ${(props) =>
    props.type === "vertical" &&
    css`
      flex-direction: column;
      justify-content: center;
      align-items: start;
      gap: 1rem;
    `}
`;

Row.defaultProps = {
  type: "horizontal",
};

export default Row;
