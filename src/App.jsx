import { useRef } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import {
  BranchesPage,
  ContactPage,
  NotFoundPage,
  ReviewsPage
} from './pages/ContentPages';
import MenuPage from './pages/MenuPage';
import { ReservationPage, ReservationConfirmationPage, MyReservationPage, AllReservationsPage } from './pages/ReservationPages';
import { PreOrderProvider } from './context/PreOrderContext.jsx';
import { ReservationProvider } from './context/ReservationContext.jsx';
import './App.css';

function App() {
  const navigationRef = useRef(null);

  return (
    <PreOrderProvider>
      <ReservationProvider>
        <Routes>
          <Route element={<SiteLayout navigationRef={navigationRef} />}>
            <Route index element={<HomePage navigationRef={navigationRef} />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="branches" element={<BranchesPage />} />
            <Route path="reservation" element={<ReservationPage />} />
            <Route path="reservation/confirmed" element={<ReservationConfirmationPage />} />
            <Route path="my-reservation" element={<MyReservationPage />} />
            <Route path="reservations" element={<AllReservationsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ReservationProvider>
    </PreOrderProvider>
  );
}

export default App;
