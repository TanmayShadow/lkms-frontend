import {Settings } from '@mui/icons-material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Profile from './pages/Home/Profile';
import './App.css';
import FileToMCQ from './pages/FileToMCQ/FileToMCQ';
import Mcq from './pages/Mcq/Mcq';
import TestDashboard from './pages/TestDashboard/TestDashboard';
import ClassroomActivities from './pages/ClassroomActivities/ClassroomActivities';
import TeacherActivityManagement2 from './pages/TeacherActivityManagement/TeacherActivityManagement2';
import NotFound from './pages/NotFound/NotFound';
import TeacherClassroom from './pages/TeacherClassroom/TeacherClassroom';
import ActivityViewer from './pages/ActivityViewer/ActivityViewer';
import RegistrationForm from './pages/Admin/RegistrationForm';
import EmailValidationPage from './pages/EmailValidationPage/EmailValidationPage';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import StudentProgressDashboard from './pages/StudentProgress/StudentProgressDashboard';
import TestResultsDashboard from './pages/TestResultsDashboard/TestResultsDashboard';
import LearningPathPage from './pages/LearningPath/LearningPathPage';
import ResearchHubPage from './pages/ResearchPaper/ResearchHubPage';
import LandingPage from './pages/LandingPage/LandingPage';
import Index from './pages/LandingPage';
import LandingPageNew from './pages/LandingPage/LandingPageNew';
import NewLandingPage from './pages/NewLandingPage/NewLandingPage';
import FileUpload from './components/ui/FileUpload';
import AboutUsPage from './components/ui/landing-page/About';
import ContactUsPage from './components/ui/landing-page/Contact';
import DocumentationPage from './components/ui/landing-page/Documentation';
import HelpAndSupportPage from './components/ui/landing-page/HelpAndSupportPage';
import CommunityPage from './components/ui/landing-page/CommunityPage';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Login Page - No Sidebar */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<NewLandingPage />} />
        <Route path="/landing" element={<NewLandingPage />} />
        {/* All Other Pages - With Sidebar */}
        <Route element={<Layout />}>
          {/* <Route path="/" element={<LandingPage />} />
          <Route path="/landing" element={<LandingPage />} /> */}
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          {/* <Route path="/settings" element={<Settings />} /> */}

          {/* Teacher urls */}
          <Route path="/ppt-to-mcq" element={<FileToMCQ />} />
          <Route path="/mcq/dashboard/:mcqId" element={<TestDashboard />} />
          <Route path="/teacher" element={<Home />} />
          <Route path="/teacher/classroom/:subjectId" element={<TeacherActivityManagement2 />} />
          <Route path="/teacher/student-progress/:studentId" element={<StudentProgressDashboard />} />
          <Route path="/teacher/classroom/results/:subjectId" element={<TestResultsDashboard />} />

          {/* Student urls */}
          <Route path="/home/classroom/:subjectId" element={<ClassroomActivities />} />
          <Route path="/home/classroom/activity" element={<ActivityViewer activityId={1}/>}/>
          <Route path="/mcq/:mcqId" element={<Mcq />} />

          {/* AI Agents */}
          <Route path="/learning-path" element={<LearningPathPage />} />
          <Route path="/research" element={<ResearchHubPage />} />
        </Route>
        
        {/* Admin Registration */}
        <Route path="/register" element={<RegistrationForm />} />

        {/* Email Validation */}
        <Route path="/validate" element={<EmailValidationPage />} />
        <Route path="/validateUser" element={<EmailValidationPage />} />
        <Route path="/reject" element={<EmailValidationPage />} />

        {/* Admin Dashboard */}
        <Route path="/admin" element={<AdminDashboard />} />
        {/* Default Route */}
        <Route path="*" element={<NotFound />} />

        {/* Other sections file About us and all*/}
        <Route path='/Aboutus' element={<AboutUsPage/>}/>
        <Route path='/Contactus' element={<ContactUsPage/>}/>
        <Route path='/Documentation' element={<DocumentationPage/>}/>
        <Route path='/Help&Support' element={<HelpAndSupportPage/>}/>
        <Route path='/Community' element={<CommunityPage/>}/>

      </Routes>
    </Router>
  );
}