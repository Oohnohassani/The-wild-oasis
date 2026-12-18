import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { NUM_OF_RESULTS_PER_PAGE } from "../utils/config";

const StyledPagination = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const P = styled.p`
  font-size: 1.4rem;
  margin-left: 0.8rem;

  & span {
    font-weight: 600;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 0.6rem;
`;

const PaginationButton = styled.button`
  background-color: ${(props) =>
    props.active ? " var(--color-brand-600)" : "var(--color-grey-50)"};
  color: ${(props) => (props.active ? " var(--color-brand-50)" : "inherit")};
  border: none;
  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.6rem 1.2rem;
  transition: all 0.3s;

  &:has(span:last-child) {
    padding-left: 0.4rem;
  }

  &:has(span:first-child) {
    padding-right: 0.4rem;
  }

  & svg {
    height: 1.8rem;
    width: 1.8rem;
  }

  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }
`;

export default function Pagination({ numOfResults }) {
  // Search Params
  const [searchParams, setSearchParams] = useSearchParams();

  // Derived states
  const page = searchParams.get("page"); // '1', '2', '3' ...etc -- string
  const currentPage = !page ? 1 : Number(page); // 1, 2, 3, ...etc -- number
  const totalPages = Math.ceil(numOfResults / NUM_OF_RESULTS_PER_PAGE); // 10

  // Results calculations
  const firstResult = (currentPage - 1) * NUM_OF_RESULTS_PER_PAGE + 1; // (1 - 1) * 10 = 1
  const lastResult = Math.min(
    currentPage * NUM_OF_RESULTS_PER_PAGE,
    numOfResults,
  ); // 1 * 10 = 10 // Note: We

  // Handlers
  function nextPage() {
    const next = currentPage === totalPages ? currentPage : currentPage + 1;

    searchParams.set("page", next);
    setSearchParams(searchParams);
  }

  function prevPage() {
    const prev = currentPage === 1 ? currentPage : currentPage - 1;

    searchParams.set("page", prev);
    setSearchParams(searchParams);
  }

  if (totalPages <= 1) return null;

  return (
    <StyledPagination>
      <P>
        Showing <span>{firstResult}</span> to <span>{lastResult}</span> of{" "}
        <span>{numOfResults}</span> results.
      </P>

      <Buttons>
        <PaginationButton onClick={prevPage} disabled={currentPage === 1}>
          <LuArrowLeft />
          <span>Previous</span>
        </PaginationButton>

        <PaginationButton
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          <span>Next</span>
          <LuArrowRight />
        </PaginationButton>
      </Buttons>
    </StyledPagination>
  );
}
