import Sidebar from "./Sidebar"
import Topbar from "./Topbar"
import { Outlet } from "react-router-dom"

export default function DashboardLayout(){

return(

<div className="layout">

<Sidebar/>

<div className="main">

<Topbar/>

<div className="content">

<Outlet/>

</div>

</div>

</div>

)

}