import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout
import AdminLayout from './components/layout/AdminLayout';

// Features
import Login from './features/auth/Login';
import Dashboard from './features/dashboard/Dashboard';
import StreamList from './features/streams/StreamList';
import StreamEdit from './features/streams/StreamEdit';
import CollegeList from './features/colleges/CollegeList';
import CollegeForm from './features/colleges/CollegeForm';
import FilterManagement from './features/filters/FilterManagement';
import FilterOptionsManager from './features/filters/components/FilterOptionsManager';

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Navigate to="/admin/login" replace />} />
                <Route path="/admin/login" element={<Login />} />

                {/* Protected Admin Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="streams" element={<StreamList />} />
                    <Route path="streams/:id" element={<StreamEdit />} />
                    <Route path="colleges" element={<CollegeList />} />
                    <Route path="colleges/:id" element={<CollegeForm />} />
                    <Route path="filters" element={<FilterManagement />} />
                    <Route path="filters/:filterId/options" element={<FilterOptionsManager />} />

                    {/* Future Routes - Placeholders */}
                    <Route path="universities" element={<ComingSoon entity="Universities" />} />
                    <Route path="coaching" element={<ComingSoon entity="Coaching Centers" />} />
                </Route>

                {/* Legacy route redirects */}
                <Route path="/add-college" element={<Navigate to="/admin/colleges" replace />} />
            </Routes>
        </Router>
    );
}

// Placeholder component for future features
const ComingSoon = ({ entity }) => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-[#0B3C5D] mb-4">{entity}</h1>
            <p className="text-xl text-gray-600 mb-8">Coming Soon!</p>
            <p className="text-gray-500">This feature is under development.</p>
        </div>
    </div>
);

export default App;
