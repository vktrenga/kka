import { BrowserRouter, Routes, Route } from "react-router-dom"

import DashboardLayout from "./layout/DashboardLayout"
import Upload from "./pages/Upload"
import Report from "./pages/Report"

export default function App() {

return (

<BrowserRouter>

<Routes>

<Route element={<DashboardLayout />}>

<Route path="/" element={<Upload />} />
<Route path="/upload" element={<Upload />} />

<Route path="/report" element={<Report />} />

</Route>

</Routes>

</BrowserRouter>

)

}