import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import RoomsPage from '@/pages/RoomsPage';
import HotelsPage from '@/pages/HotelsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<RoomsPage />} />
          <Route path="/hotels" element={<HotelsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}