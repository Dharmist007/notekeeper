import { logout } from "../../utils";

const DashboardHeader = () => {
  return (
    <div>
      DashboardHeader
      <button onClick={() => logout()}>Logout</button>
    </div>
  );
};

export default DashboardHeader;
