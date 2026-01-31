import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import Home from './pages/homepage/Home';
import About from './pages/about/About';
import AddCollege from './pages/listing/AddCollege';
import EngineeringListing from './pages/listing/EngineeringListing';

// Import stream page (removed - unused)
// import StreamPage from './pages/streams/StreamPage';

// Import filter page
import FilterPage from './pages/filter/FilterPage';

// Import college detail page
import CollegeDetails from './pages/universityViewPage/CollegeDetails';

// Import admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import StreamManagement from './pages/admin/StreamManagement';
import ViewColleges from './pages/admin/ViewColleges';
import EditCollege from './pages/admin/EditCollege';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="add-college" element={<AddCollege />} />

        {/* College Listing Routes */}
        <Route path="colleges/engineering" element={<EngineeringListing />} />

        {/* College Detail Route */}
        <Route path="college/:id" element={<CollegeDetails />} />

        {/* Dynamic Stream Route (removed - unused) */}
        {/* <Route path="stream/:streamId" element={<StreamPage />} /> */}

        {/* Filter Routes */}
        <Route path="filter" element={<FilterPage />} />
        <Route path="filter/:streamId" element={<FilterPage />} />

        {/* Admin Routes */}
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="admin/dashboard" element={<AdminDashboard />} />
        <Route path="admin/streams" element={<StreamManagement />} />
        <Route path="admin/colleges" element={<ViewColleges />} />
        <Route path="admin/colleges/:id/edit" element={<EditCollege />} />
      </Route>
    </Routes>
  );
}

export default App;
