import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import StudentDashboard from './pages/Student/StudentDashboard';
import ViewProfile from './pages/Student/ViewProfile';
import EditProfile from './pages/Student/EditProfile';
import ViewDrives from './pages/Student/ViewDrives';
import MyApplications from './pages/Student/MyApplications';
import StaffDashboard from './pages/Staff/StaffDashboard';
import CreateDrive from './pages/Staff/CreateDrive';
import StaffViewDrives from './pages/Staff/ViewDrives';
import StaffViewApplicants from './pages/Staff/ViewApplicants';
import SearchStudents from './pages/Staff/SearchStudents';
import StaffViewStudentProfile from './pages/Staff/ViewStudentProfile';
import CompanyDashboard from './pages/Company/CompanyDashboard';
import CompanyViewApplicants from './pages/Company/ViewApplicants';
import CompanyViewStudentProfile from './pages/Company/ViewStudentProfile';
import StudentNavbar from './components/StudentNavbar';
import StaffNavbar from './components/StaffNavbar';
import CompanyNavbar from './components/CompanyNavbar';
import { AuthProvider, useAuth } from './context/AuthContext';

const RequireAuth = ({ children, role }) => {
  const { token, role: userRole } = useAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (role && userRole !== role) {
    return <Navigate to={`/${userRole}`} replace />;
  }
  return children;
};

const AppShell = () => {
  const { token, role, logout } = useAuth();
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="app-header">
          <h1>IIT Jammu Placement Cell</h1>
        </header>
        {token && role === 'student' && <StudentNavbar />}
        {token && role === 'staff' && <StaffNavbar />}
        {token && role === 'company' && <CompanyNavbar />}
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/student"
              element={
                <RequireAuth role="student">
                  <StudentDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/student/drives"
              element={
                <RequireAuth role="student">
                  <ViewDrives />
                </RequireAuth>
              }
            />
            <Route
              path="/student/applications"
              element={
                <RequireAuth role="student">
                  <MyApplications />
                </RequireAuth>
              }
            />
            <Route
              path="/student/profile"
              element={
                <RequireAuth role="student">
                  <ViewProfile />
                </RequireAuth>
              }
            />
            <Route
              path="/student/profile/edit"
              element={
                <RequireAuth role="student">
                  <EditProfile />
                </RequireAuth>
              }
            />

            <Route
              path="/staff"
              element={
                <RequireAuth role="staff">
                  <StaffDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/staff/create-drive"
              element={
                <RequireAuth role="staff">
                  <CreateDrive />
                </RequireAuth>
              }
            />
            <Route
              path="/staff/drives"
              element={
                <RequireAuth role="staff">
                  <StaffViewDrives />
                </RequireAuth>
              }
            />
            <Route
              path="/staff/drives/:driveId/applicants"
              element={
                <RequireAuth role="staff">
                  <StaffViewApplicants />
                </RequireAuth>
              }
            />
            <Route
              path="/staff/students"
              element={
                <RequireAuth role="staff">
                  <SearchStudents />
                </RequireAuth>
              }
            />
            <Route
              path="/staff/students/:studentId"
              element={
                <RequireAuth role="staff">
                  <StaffViewStudentProfile />
                </RequireAuth>
              }
            />

            <Route
              path="/company"
              element={
                <RequireAuth role="company">
                  <CompanyDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/company/drives/:driveId/applicants"
              element={
                <RequireAuth role="company">
                  <CompanyViewApplicants />
                </RequireAuth>
              }
            />
            <Route
              path="/company/students/:studentId"
              element={
                <RequireAuth role="company">
                  <CompanyViewStudentProfile />
                </RequireAuth>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;
