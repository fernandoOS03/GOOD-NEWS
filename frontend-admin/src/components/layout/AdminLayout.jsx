import {Outlet} from "react-router-dom";
import {Sidebar} from "../../pages/Sidebar";
import {Navbar} from "../admin/Navbar";


export const AdminLayout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <Navbar />
            <main style={{ flex: 1, padding: "20px"}}>
                <Outlet />
            </main>
        </div>
    </div>
  )
}
