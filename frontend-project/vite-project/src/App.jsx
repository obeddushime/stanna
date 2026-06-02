import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Spareparttable from "./Pages/Spareparttable";
import Sparepartform from "./Pages/Sparepartform";
import Stockintable from "./Pages/Stockintable";
import Stockinform from "./Pages/Stockinform";
import Stockouttable from "./Pages/Stockouttable";
import Stockoutform from "./Pages/Stockoutform";
import StockoutUpdate from "./Pages/StockoutUpdate";
import Report from "./Pages/Report";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        <Route path="/spareparts" element={<Layout><Spareparttable /></Layout>} />
        <Route path="/spareparts/new" element={<Layout><Sparepartform /></Layout>} />
        <Route path="/spareparts/:id" element={<Layout><Sparepartform /></Layout>} />
        <Route path="/stockin" element={<Layout><Stockintable /></Layout>} />
        <Route path="/stockin/new" element={<Layout><Stockinform /></Layout>} />
        <Route path="/stockout" element={<Layout><Stockouttable /></Layout>} />
        <Route path="/stockout/new" element={<Layout><Stockoutform /></Layout>} />
        <Route path="/stockout/:id" element={<Layout><StockoutUpdate /></Layout>} />
        <Route path="/report" element={<Layout><Report /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}
