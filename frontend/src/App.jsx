import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './shared/components/layouts';
import HomePage from './features/home/pages/HomePage';
import About from './pages/about/About';
import AddCollege from './pages/listing/AddCollege';
import EngineeringListing from './pages/listing/EngineeringListing';

// Import filter page
import FilterPage from './features/filters/pages/FilterPage';

// Import college detail page
import CollegeDetails from './features/colleges/pages/CollegeDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="add-college" element={<AddCollege />} />

        {/* College Listing Routes */}
        <Route path="colleges/engineering" element={<EngineeringListing />} />

        {/* College Detail Route */}
        <Route path="college/:id" element={<CollegeDetails />} />

        {/* Dynamic Stream Route (removed - unused) */}
        {/* <Route path="stream/:streamId" element={<StreamPage />} /> */}

        {/* Filter Routes - SEO Friendly */}
        <Route path="filter" element={<FilterPage />} />

        {/* OPTIMIZED ROUTES - City-First Pattern */}
        {/* /pune/engineering-colleges */}
        <Route path=":city/:stream-colleges" element={<FilterPage />} />

        {/* /pune/engineering-colleges/btech */}
        <Route path=":city/:stream-colleges/:course" element={<FilterPage />} />

        {/* OLD ROUTES - Kept for backward compatibility */}
        {/* Dynamic Stream Routes: /engineering-colleges, /medical-colleges, etc. */}
        <Route path=":streamSlug-colleges" element={<FilterPage />} />

        {/* Dynamic Stream + Course Routes: /engineering-colleges/btech, /medical-colleges/mbbs */}
        <Route path=":streamSlug-colleges/:courseSlug" element={<FilterPage />} />

        {/* Legacy filter route with streamId (backward compatibility) */}
        <Route path="filter/:streamId" element={<FilterPage />} />
      </Route>
    </Routes>
  );
}

export default App;
