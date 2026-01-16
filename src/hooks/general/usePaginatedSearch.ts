// import { useState, useEffect, useCallback } from 'react';
// import { useApiRequest } from './useApiRequest';
// import { CursorPaginationType, FilterOptionType } from '@/types/schedule';
// import debounce from 'lodash/debounce';

// interface UsePaginatedSearchProps {
//   endpoint: string;
//   searchTerm: string;
//   initialData?: FilterOptionType[];
// }

// interface SearchResponse {
//   data: FilterOptionType[];
//   pagination: CursorPaginationType;
// }

// export const usePaginatedSearch = ({
//   endpoint,
//   searchTerm,
//   initialData = [],
// }: UsePaginatedSearchProps) => {
//   const [options, setOptions] = useState<FilterOptionType[]>(initialData);
//   const [nextCursor, setNextCursor] = useState<string | undefined>(undefined);
//   const [hasMore, setHasMore] = useState(true);
//   const [isSearching, setIsSearching] = useState(false);

//   const { makeApiCall, isLoading } = useApiRequest<SearchResponse>({
//     endpoint,
//     hitApiOnMount: false,
//   });

//   const fetchOptions = useCallback(
//     async (cursor?: string) => {
//       try {
//         setIsSearching(true);
//         const response = await makeApiCall({
//           params: {
//             search: searchTerm,
//             cursor,
//           },
//         });

//         if (response.data) {
//           const { data, pagination } = response.data;
//           setOptions((prev) => (cursor ? [...prev, ...data] : data));
//           setNextCursor(pagination.nextCursor);
//           setHasMore(pagination.hasMore);
//         }
//       } catch (error) {
//         console.error('Error fetching options:', error);
//       } finally {
//         setIsSearching(false);
//       }
//     },
//     [searchTerm, makeApiCall]
//   );

//   const debouncedFetch = useCallback(
//     debounce((term: string) => {
//       if (term !== searchTerm) return;
//       fetchOptions();
//     }, 500),
//     [fetchOptions]
//   );

//   useEffect(() => {
//     setOptions([]);
//     setNextCursor(undefined);
//     setHasMore(true);
//     debouncedFetch(searchTerm);

//     return () => {
//       debouncedFetch.cancel();
//     };
//   }, [searchTerm, debouncedFetch]);

//   const loadMore = useCallback(() => {
//     if (!hasMore || isLoading) return;
//     fetchOptions(nextCursor);
//   }, [fetchOptions, hasMore, isLoading, nextCursor]);

//   return {
//     options,
//     isLoading: isLoading || isSearching,
//     hasMore,
//     loadMore,
//   };
// };
