import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ReservationContext = createContext(null);
const STORAGE_KEY = 'grand-table-reservations-v2';

function readReservations() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    const legacy = window.localStorage.getItem('grand-table-reservation-v1');
    return legacy ? [JSON.parse(legacy)] : [];
  } catch {
    return [];
  }
}

function persist(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function ReservationProvider({ children }) {
  const [reservations, setReservations] = useState(readReservations);
  const reservation = reservations[reservations.length - 1] || null;
  const nextReservationNumber = `GT-${String(reservations.reduce((max, item) => Math.max(max, Number(item.sequence) || 0), 0) + 1).padStart(6, '0')}`;

  const createReservation = useCallback((details) => {
    const occupied = reservations.some((item) => item.date === details.date && item.timeLabel === details.timeLabel);
    if (occupied) throw new Error('That time has just been reserved. Please choose another available time.');
    const sequence = reservations.reduce((max, item) => Math.max(max, Number(item.sequence) || 0), 0) + 1;
    const guestCount = Number(details.guests);
    const tablePool = guestCount === 12
      ? [19, 20, 21, 22]
      : guestCount === 6
        ? [13, 14, 15, 16, 17, 18]
        : Array.from({ length: 12 }, (_, index) => index + 1);
    const assigned = {
      ...details,
      sequence,
      reservationNumber: `GT-${String(sequence).padStart(6, '0')}`,
      tableNumber: tablePool[Math.floor(Math.random() * tablePool.length)],
      createdAt: new Date().toISOString()
    };
    const updated = [...reservations, assigned];
    persist(updated);
    setReservations(updated);
    return assigned;
  }, [reservations]);

  const findReservation = useCallback((number) => reservations.find((item) => item.reservationNumber === number), [reservations]);
  const isTimeBooked = useCallback((date, timeLabel) => reservations.some((item) => item.date === date && item.timeLabel === timeLabel), [reservations]);
  const value = useMemo(() => ({ reservation, reservations, nextReservationNumber, createReservation, findReservation, isTimeBooked }), [reservation, reservations, nextReservationNumber, createReservation, findReservation, isTimeBooked]);
  return <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>;
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (!context) throw new Error('useReservation must be used inside ReservationProvider');
  return context;
}
