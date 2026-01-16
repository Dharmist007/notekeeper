import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store";
import type { AppDispatch } from "../../store";
import { showLoader, hideLoader } from "../../store/slices/loaderDataSlice";

export const useLoader = () => {
  const dispatch = useDispatch<AppDispatch>();
  const loaderData = useSelector((state: RootState) => state.loaderData);

  const showFullPageLoader = (text?: string) => {
    dispatch(showLoader(text));
  };

  const hideFullPageLoader = () => {
    dispatch(hideLoader());
  };

  const isLoading = loaderData.isVisible;

  return {
    showFullPageLoader,
    hideFullPageLoader,
    isLoading,
    loaderText: loaderData.loaderText,
  };
}; 