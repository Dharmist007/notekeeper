import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface useTabsProps {
  initialTab: string;
  tabQueryName?: string;
}
const useTabs = ({ initialTab, tabQueryName = "tabId" }: useTabsProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract the tab from the query string
  const queryParams = new URLSearchParams(location.search);
  const tabFromQuery = queryParams.get(tabQueryName) || initialTab;
  const [selectedTab, setSelectedTab] = useState(tabFromQuery);

  // update
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    params.set(tabQueryName, selectedTab); // Update the 'tab' query parameter
    navigate({
      pathname: location.pathname,
      search: params.toString(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab, location.search, navigate]);

  // Function to handle tab changes
  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
  };

  return { selectedTab, handleTabChange };
};

export default useTabs;
