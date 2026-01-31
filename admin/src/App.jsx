import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import StreamManagement from './pages/StreamManagement';
import ViewColleges from './pages/ViewColleges';
import EditCollege from './pages/EditCollege';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/admin/login" replace />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/streams" element={<StreamManagement />} />
                <Route path="/admin/colleges" element={<ViewColleges />} />
                <Route path="/admin/colleges/:id" element={<EditCollege />} />
                <Route path="/add-college" element={<Navigate to="/admin/colleges" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
