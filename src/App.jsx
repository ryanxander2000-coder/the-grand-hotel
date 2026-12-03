import { useRef } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import {
  BranchesPage,
  ContactPage,
  NotFoundPage,
  ReservationPage,
  ReviewsPage
} from './pages/ContentPages';
import MenuPage from './pages/MenuPage';
import { PreOrderProvider } from './context/PreOrderContext.jsx';
import './App.css';

function App() {
  const navigationRef = useRef(null);

  return (
    <PreOrderProvider>
      <Routes>
        <Route element={<SiteLayout navigationRef={navigationRef} />}>
          <Route index element={<HomePage navigationRef={navigationRef} />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="branches" element={<BranchesPage />} />
          <Route path="reservation" element={<ReservationPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </PreOrderProvider>
  );
}

export default App;
