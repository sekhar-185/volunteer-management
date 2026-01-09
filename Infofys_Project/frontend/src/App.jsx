import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
//import Register from "./pages/Register";
//import Login from "./pages/Login";
import {Toaster} from 'react-hot-toast';
import AuthPage from "./pages/AuthPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import VolunteerDashboard from "./pages/volunteer/Dashboard";
import OrganizerDashboard from "./pages/organizer/Dashboard";
import Participants from "./pages/organizer/Participants";
import Profile from "./pages/profile/Profile";
import EventDetails from "./pages/volunteer/EventDetails";




function App() {
  return (
    <BrowserRouter>
     <Toaster/>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/auth" element={<AuthPage />} />
          <Route
                   path="/volunteer/dashboard"
                   element={
                     <ProtectedRoute role="VOLUNTEER">
                       <VolunteerDashboard />
                     </ProtectedRoute>
                   }
                 />

                 <Route
                   path="/organizer/dashboard"
                   element={
                     <ProtectedRoute role="ORGANIZER">
                       <OrganizerDashboard />
                     </ProtectedRoute>
                   }
                 />
                 <Route path="/profile" element={<Profile />} />

                 <Route
                   path="/organizer/events/:eventId/participants"
                   element={<Participants />}
                 />

                 <Route path="/volunteer/events/:eventId" element={<EventDetails />} />




      </Routes>
    </BrowserRouter>
  );
}

export default App;



