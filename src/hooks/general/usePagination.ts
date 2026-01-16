import { useState } from "react";

interface PaginationState {
  [key: string]: number;
  skip: number;
  limit: number;
}

interface UsePaginationProps {
  initialLimit?: number;
  initialSkip?: number;
  onPageChange?: (payload: PaginationState) => void;
}

const usePagination = ({
  initialLimit = 10,
  initialSkip = 0,
  onPageChange,
}: UsePaginationProps = {}) => {
  const [paginationState, setPaginationState] = useState<PaginationState>({
    skip: initialSkip,
    limit: initialLimit,
  });

  const handlePageChange = (pageNumber: number) => {
    const newPayload = {
      skip: pageNumber * paginationState.limit,
      limit: paginationState.limit,
    };

    setPaginationState(newPayload);

    if (onPageChange) {
      onPageChange(newPayload);
    }
  };

  const resetPagination = () => {
    const resetPayload = {
      skip: initialSkip,
      limit: initialLimit,
    };
    setPaginationState(resetPayload);

    if (onPageChange) {
      onPageChange(resetPayload);
    }
  };

  return {
    paginationState,
    handlePageChange,
    resetPagination,
  };
};

export default usePagination;
