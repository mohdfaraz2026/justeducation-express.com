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

        {/* Filter Routes - SEO Friendly */}
        <Route path="filter" element={<FilterPage />} />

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
