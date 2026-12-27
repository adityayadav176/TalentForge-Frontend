
import { Route, Routes, useLocation } from "react-router"
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Protected from './Routes/ProtectedRoute'
import InterviewReportInputs from './pages/InterviewReportInputs'
import Home from './pages/Home'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import PageNotFound from './pages/PageNotFound'
import InterviewReport from "./components/Interview/InterviewReport"
import Reports from "./pages/Reports"
import About from "./pages/About"
import BottomBar from "./pages/BottomBar"

function App() {
    const location = useLocation()

    const isAuthPage = ['/login', '/signup'].includes(location.pathname)

    const isKnownPage =
        location.pathname === '/' ||
        location.pathname === '/interviewReportInput' ||
        location.pathname === '/reports' ||
        location.pathname === '/about' || 
        location.pathname.startsWith('/report/')

    const showLayout = !isAuthPage && isKnownPage

    return (
        <>
            {showLayout && <Navbar />}
            <div className="md:hidden">
                <BottomBar/>
            </div>

            <Routes>
                <Route path='/' element={<Protected><Home /></Protected>} />
                <Route path='/login' element={<Login />} />
                <Route path='/about' element={<About />} />
                <Route path='/signup' element={<Signup />} />
                <Route path='/bottom' element={<BottomBar />} />
                <Route path='/interviewReportInput' element={<Protected><InterviewReportInputs /></Protected>} />
                <Route path='/reports' element={<Protected><Reports /></Protected>} />
                <Route path='/report/:reportId' element={<Protected><InterviewReport /></Protected>} />
                <Route path='*' element={<PageNotFound />} />
            </Routes>
            {showLayout && (
                <div className="hidden md:block">
                    <Footer />
                </div>
            )}
        </>
    )
}

export default App
