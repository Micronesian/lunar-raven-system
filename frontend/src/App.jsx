import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardHome from './pages/DashboardHome.jsx';
import FeesPage from './pages/FeesPage.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import AttendancePage from './pages/AttendancePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardHome />} />
      <Route path="/dashboard/fees" element={<FeesPage />} />
      <Route path="/dashboard/courses" element={<CoursesPage />} />
      <Route path="/dashboard/attendance" element={<AttendancePage />} />
      <Route path="/dashboard/profile" element={<ProfilePage />} />
    </Routes>
  );
}

export default App;
