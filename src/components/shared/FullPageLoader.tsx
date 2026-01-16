import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { cn } from "../../utils/cn";

const FullPageLoader = () => {
  const loaderData = useSelector((state: RootState) => state.loaderData);

  if (!loaderData?.isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center justify-center space-y-4 p-8">
        {/* Spinner */}
        <div className="relative">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          <div
            className="absolute inset-0 h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-primary/40"
            style={{ animationDelay: "-0.5s" }}
          />
        </div>

        {/* Loading Text */}
        {loaderData?.loaderText && (
          <div className="text-center">
            <p className="text-lg font-medium text-foreground">
              {typeof loaderData.loaderText === "string"
                ? loaderData.loaderText
                : "Loading..."}
            </p>
            <div className="mt-2 flex space-x-1">
              <div
                className="h-1 w-1 animate-bounce rounded-full bg-primary"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="h-1 w-1 animate-bounce rounded-full bg-primary"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="h-1 w-1 animate-bounce rounded-full bg-primary"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FullPageLoader;
