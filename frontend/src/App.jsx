import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import Home from './pages/homepage/Home';
import About from './pages/about/About';
import AddCollege from './pages/listing/AddCollege';

// Import all stream pages
import EngineeringStream from './pages/streams/Engineering';
import ManagementStream from './pages/streams/Management';
import MedicalStream from './pages/streams/Medical';
import ScienceStream from './pages/streams/Science';
import LawStream from './pages/streams/Law';
import PharmacyStream from './pages/streams/Pharmacy';
import ComputerApplicationStream from './pages/streams/ComputerApplication';
import ArtsStream from './pages/streams/Arts';
import ArchitectureStream from './pages/streams/Architecture';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="add-college" element={<AddCollege />} />

        {/* Stream Routes */}
        <Route path="stream/engineering" element={<EngineeringStream />} />
        <Route path="stream/management" element={<ManagementStream />} />
        <Route path="stream/medical" element={<MedicalStream />} />
        <Route path="stream/science" element={<ScienceStream />} />
        <Route path="stream/law" element={<LawStream />} />
        <Route path="stream/pharmacy" element={<PharmacyStream />} />
        <Route path="stream/computer-application" element={<ComputerApplicationStream />} />
        <Route path="stream/arts" element={<ArtsStream />} />
        <Route path="stream/architecture" element={<ArchitectureStream />} />
      </Route>
    </Routes>
  );
}

export default App;
