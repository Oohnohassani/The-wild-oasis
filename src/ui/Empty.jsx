import styled from "styled-components";
import { Frown } from "lucide-react";

const EmptyContainer = styled.div`
  min-height: 320px;
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 16px;
  padding: 48px 24px;

  text-align: center;
`;

const Icon = styled(Frown)`
  width: 72px;
  height: 72px;
  stroke-width: 1.3;
  color: #a1a1aa;
`;

const Message = styled.p`
  margin: 0;

  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;

  color: #52525b;
`;

const SubMessage = styled.span`
  display: block;
  margin-top: 6px;

  font-size: 14px;
  font-weight: 400;

  color: #a1a1aa;
`;

function Empty({ resource }) {
  return (
    <EmptyContainer>
      <Icon />

      <Message>
        No {resource} could be found.
        <SubMessage>Try checking back later.</SubMessage>
      </Message>
    </EmptyContainer>
  );
}

export default Empty;
