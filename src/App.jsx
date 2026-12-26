import {Route, Routes, useLocation} from "react-router"
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Protected from './Routes/ProtectedRoute'
import InterviewReportInputs from './pages/InterviewReportInputs'
import Home from './pages/Home'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import PageNotFound from './pages/PageNotFound'
import InterviewReport from "./components/Interview/InterviewReport"

function App() {
  const location = useLocation();
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);
  const isKnownPage = ['/', '/login', '/signup', '/interviewReportInput', '/report'].includes(location.pathname);
  const showLayout = !isAuthPage && isKnownPage;
  return (
    <>
    {showLayout && <Navbar/>}
    <Routes>
        <Route path='/' element={<Protected><Home/></Protected>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/report' element={<Protected><InterviewReport/></Protected>}/>
        <Route path='/interviewReportInput' element={<Protected><InterviewReportInputs/></Protected>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    {showLayout && <Footer/>}
    </>
  )
}

export default App
