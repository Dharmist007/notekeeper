import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PROTECTED_ROUTES_PATHS } from "@/routes/protectedRoutes";
import { PUBLIC_ROUTES_PATHS } from "@/routes/publicRoutes";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-6xl font-bold text-primary mb-4">
            404
          </CardTitle>
          <CardDescription className="text-xl">Page Not Found</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            The page you are looking for doesn't exist or has been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Button asChild>
              <Link to={PROTECTED_ROUTES_PATHS.DASHBOARD.path}>Go Home</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to={PUBLIC_ROUTES_PATHS.LOGIN.path}>Sign In</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFoundPage;
