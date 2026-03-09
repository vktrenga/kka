import { Link } from "react-router-dom"

export default function Sidebar(){

return(

<div className="sidebar" style={{ height: "100%", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>

<h2>Retail</h2>

<ul>

<li>
<Link to="/">Upload</Link>
</li>

<li>
<Link to="/report">Reports</Link>
</li>


</ul>

</div>

)

}