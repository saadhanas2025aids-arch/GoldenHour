
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import HospitalRegister from "./pages/HospitalRegister";
import AmbulanceRegister from "./pages/AmbulanceRegister";

// Admin
import AdminLayout from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminSettings from "./pages/Admin/settings";
import AdminUserDetails from "./pages/Admin/userDetails";
import OrganisationRequests from "./pages/Admin/organisationRequests";
import CreateUser from "./pages/Admin/createUser";

// Dispatcher
import DispatcherLayout from "./pages/Dispatcher/dispatcherLayout";
import DispatcherDashboard from "./pages/Dispatcher/dashboard";

// Hospital
import HospitalLayout from "./pages/Hospital/hospitalLayout";
import HospitalDashboard from "./pages/Hospital/dashboard";

// Ambulance
import AmbulanceLayout from "./pages/Ambulance/ambulanceLayout";
import AmbulanceDashboard from "./pages/Ambulance/dashboard";


// Classroom testing
import TestRegister from "./pages/TestRegister";
import TestLogin from "./pages/TestLogin";
import TestDashboard from "./pages/TestDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Organisation Registration */}
        <Route path="/register" element={<Register />} />
        <Route path="/hospital-register" element={<HospitalRegister />} />
        <Route path="/ambulance-register" element={<AmbulanceRegister />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="admindashboard" element={<AdminDashboard />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="userdetails" element={<AdminUserDetails />} />
          <Route path="organisationrequests" element={<OrganisationRequests />} />
          <Route path="createuser" element={<CreateUser />} />
        </Route>

        {/* Dispatcher */}
        <Route path="/dispatcher" element={<DispatcherLayout />}>
          <Route path="dashboard" element={<DispatcherDashboard />} />
        </Route>

        {/* Hospital */}
        <Route path="/hospital" element={<HospitalLayout />}>
          <Route path="dashboard" element={<HospitalDashboard />} />
          <Route path="createuser" element={<CreateUser />} />
        </Route>

        {/* Ambulance */}
        <Route path="/ambulance" element={<AmbulanceLayout />}>
          <Route path="dashboard" element={<AmbulanceDashboard />} />
          <Route path="createuser" element={<CreateUser />} />
        </Route>

        {/* Classroom Testing */}
        <Route path="/classroom/register" element={<TestRegister />} />
        <Route path="/classroom/login" element={<TestLogin />} />
        <Route path="/classroom/dashboard" element={<TestDashboard />} />

        {/* Existing Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
