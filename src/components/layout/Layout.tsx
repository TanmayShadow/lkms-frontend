import { Outlet, useLocation } from "react-router-dom";
import SideDrawer from "../ui/SideDrawer";

const Layout = () => {
  const location = useLocation();
  
  // Hide sidebar for login page
  const isLoginPage = location.pathname === "/login";

  return (
    <div className="app-container" style={{ display: "flex" }}>
      {!isLoginPage && <SideDrawer />}
      <div className="content-container" style={{ flex: 1, padding: "20px" }}>
        <Outlet /> {/* This will render the pages based on the route */}
      </div>
    </div>
  );
};

export default Layout;
