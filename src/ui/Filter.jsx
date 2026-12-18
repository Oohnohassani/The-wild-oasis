import { useSearchParams } from "react-router-dom";
import styled, { css } from "styled-components";

const StyledFilter = styled.div`
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-sm);
  padding: 0.4rem;
  display: flex;
  gap: 0.4rem;
`;

const FilterButton = styled.button`
  background-color: var(--color-grey-0);
  border: none;

  ${(props) =>
    props.active &&
    css`
      background-color: var(--color-brand-600);
      color: var(--color-brand-50);
    `}

  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;
  /* To give the same height as select */
  padding: 0.44rem 0.8rem;
  transition: all 0.3s;

  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }
`;

export default function Filter({ filterField, options }) {
  // Search params url
  const [searchParams, setSearchParams] = useSearchParams("all");
  const currentFilterValue =
    searchParams.get(filterField) || options?.at(0).value;

  // Handler
  function handleClick(value) {
    // 00. Reset filter everytime (on every click)
    if (searchParams.get("page")) searchParams.set("page", 1);

    // 01. Set url after click
    searchParams.set(filterField, value);
    // searchParams.set("discount", value);

    // 02. Update url to the new state value
    setSearchParams(searchParams);
  }

  // const options = [{ value: "all", label: "All" }],

  return (
    <StyledFilter>
      {/* <FilterButton onClick={() => handleClick("all")}>All</FilterButton>
      <FilterButton onClick={() => handleClick("with-discount")}>
        Dicount
      </FilterButton>
      <FilterButton onClick={() => handleClick("no-discount")}>
        No Dicount
      </FilterButton> */}

      {options?.map((option, i) => (
        <FilterButton
          key={option.value}
          onClick={() => handleClick(option.value)}
          active={currentFilterValue === option.value}
          disabled={currentFilterValue === option.value}
        >
          {option.label}
        </FilterButton>
      ))}
    </StyledFilter>
  );
}
