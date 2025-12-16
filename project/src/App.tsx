import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Aboutus from "./components/Aboutus";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Pricing from "./components/Pricing";
import Digital from "./pages/Digital";
import PreStart from "./pages/PreStart";
import StaffTime from "./pages/StaffTime";
import CustomInvoice from "./pages/CustomInvoice";
import JobSchedule from "./pages/JobSchedule";
import JobManagement from "./pages/JobManagement";
import RemoteApproval from "./pages/RemoteApproval";
import HeavyCivil from "./pages/HeavyCivil";
import CleaningBusiness from "./pages/CleaningBusiness";
import Concrete from "./pages/Concrete";
import Crane from "./pages/Crane";
import DeliveryBusiness from "./pages/DeliveryBusiness";
import Electrical from "./pages/Electrical";
import Plumbing from "./pages/Plumbing";
import EfficientProject from "./pages/EfficientProject";
import Geotechnical from "./pages/Geotechnical";
import Contacts from "./components/Contacts";
import PlantManagement from "./pages/PlantManagement";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<Hero />}></Route>
        <Route path="Aboutus" element={<Aboutus />}></Route>
        <Route path="Blog" element={<Blog />}></Route>
        <Route path="Contact" element={<Contact />}></Route>
        <Route path="Pricing" element={<Pricing />}></Route>
        <Route path="Digital" element={<Digital />}></Route>
        <Route path="PreStart" element={<PreStart />}></Route>
        <Route path="StaffTime" element={<StaffTime />}></Route>
        <Route path="CustomInvoice" element={<CustomInvoice />}></Route>
        <Route path="JobSchedule" element={<JobSchedule />}></Route>
        <Route path="JobManagement" element={<JobManagement />}></Route>
        <Route path="RemoteApproval" element={<RemoteApproval />}></Route>
        <Route path="HeavyCivil" element={<HeavyCivil />}></Route>
        <Route path="CleaningBusiness" element={<CleaningBusiness />}></Route>
        <Route
          path="plant-and-equipment-management-software"
          element={<PlantManagement />}
        ></Route>
        <Route
          path="crane-and-rigging-contractor-software"
          element={<Crane />}
        ></Route>
        <Route
          path="digital-docketing-app-for-concreting"
          element={<Concrete />}
        ></Route>
        <Route
          path="proof-of-delivery-app"
          element={<DeliveryBusiness />}
        ></Route>
        <Route
          path="electrical-contractor-software"
          element={<Electrical />}
        ></Route>
        <Route
          path="plumbing-contractor-software"
          element={<Plumbing />}
        ></Route>
        <Route
          path="excavation-and-earthmoving-contractor-software"
          element={<EfficientProject />}
        ></Route>
        <Route
          path="geotechnical-engineer-app"
          element={<Geotechnical />}
        ></Route>
        <Route path="contacts" element={<Contacts />}></Route>
      </Routes>

      <Footer />
    </div>
  );
}
export default App;
