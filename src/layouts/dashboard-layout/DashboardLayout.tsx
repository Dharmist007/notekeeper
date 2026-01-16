import Layout from "../../components/layout/Layout";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return <Layout>{children}</Layout>;
};

export default DashboardLayout;
