import { Outlet, useLocation } from "react-router-dom";
import SideDrawer from "../ui/SideDrawer";
import Header from "../ui/Header";
import { useState } from "react";

const Layout = () => {
    const location = useLocation();

    // Hide sidebar for login page
    const isLoginPage = location.pathname === "/login";
    const [mobileViewOpen, setMobileViewOpen] = useState(false);

    const handleToggle = () => {
        setMobileViewOpen(!mobileViewOpen);
    };

    return (
        <div className="app-container" style={{ display: "flex", background:"#F9FAFB" }}>
            {/* {!isLoginPage && <Header handleToggle={handleToggle}/>} */}
            {!isLoginPage && <SideDrawer mobileViewOpen={mobileViewOpen} handleToggle={handleToggle}/>}
            <div className="content-container" style={{ flex: 1, padding: "20px", margin:"20px" }}>
                <Outlet /> {/* This will render the pages based on the route */}
            </div>
        </div>
    );
};

export default Layout;
