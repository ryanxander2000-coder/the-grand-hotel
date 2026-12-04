import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock3, Hash, Search, Users } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';

const guestOptions = [1, 2, 3, 4, 6, 12];
const timeSlots = Array.from({ length: 28 }, (_, index) => { const total = 9 * 60 + index * 30; const hour24 = Math.floor(total / 60); const minute = total % 60; const period = hour24 >= 12 ? 'PM' : 'AM'; const hour12 = hour24 % 12 || 12; return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${period}`; });
const now = new Date();
const calendarYears = Array.from({ length: 21 }, (_, index) => now.getFullYear() - 10 + index);
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function ReservationForm() {
  const navigate = useNavigate();
  const { createReservation, findReservation, isTimeBooked, nextReservationNumber } = useReservation();
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [timeLabel, setTimeLabel] = useState('07:00 PM');
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [lookupNumber, setLookupNumber] = useState('');
  const [lookupError, setLookupError] = useState('');

  const days = useMemo(() => new Date(year, month + 1, 0).getDate(), [year, month]);
  const firstDay = useMemo(() => new Date(year, month, 1).getDay(), [year, month]);
  const selectedDate = date ? new Date(year, month, Number(date)) : null;
  const isoDate = date ? `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}` : ''; 
  const minimumDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isPastDate = (day) => new Date(year, month, day) < minimumDate;

  function submit(event) {
    event.preventDefault();
    if (!name.trim() || !date) {
      setError('Please enter your name and select a reservation date.');
      return;
    }
    if (selectedDate < minimumDate) {
      setError('Please choose today or a future date.');
      return;
    }
    try {
      const booking = createReservation({
        name: name.trim(), guests, date: isoDate,
        dateLabel: `${monthNames[month]} ${date}, ${year}`, timeLabel
      });
      navigate('/reservation/confirmed', { state: { reservationNumber: booking.reservationNumber } });
    } catch (bookingError) { setError(bookingError.message); }
  }

  function lookup(event) {
    event.preventDefault();
    if (findReservation(lookupNumber.trim().toUpperCase())) {
      navigate('/my-reservation', { state: { reservationNumber: lookupNumber.trim().toUpperCase() } });
    } else {
      setLookupError('No matching reservation was found in this browser.');
    }
  }

  return (
    <section className="route-page reservation-page" aria-labelledby="reservation-title">
      <div className="intro-kicker route-entrance">AN EVENING TO REMEMBER</div>
      <h1 className="route-page-title route-entrance" id="reservation-title">Reservation</h1>
      <p className="reservation-intro route-entrance">A table, thoughtfully prepared for your arrival.</p>
      <form className="reservation-form" onSubmit={submit} noValidate>
        <label className="reservation-field reservation-name-card">
          <span className="reservation-field-label">01 · GUEST NAME</span>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your full name" autoComplete="name" />
        </label>

        <label className="reservation-field">
          <span className="reservation-field-label"><Users size={14}/> 02 · TABLE SIZE</span>
          <select value={guests} onChange={(event) => setGuests(event.target.value)}>
            {guestOptions.map((count) => <option value={count} key={count}>{count} {count === 1 ? 'Guest' : 'Guests'}</option>)}
          </select>
        </label>

        <div className="reservation-field time-field">
          <span className="reservation-field-label"><Clock3 size={14}/> 03 · RESERVATION TIME · EVERY 30 MINUTES</span>
          <label className="time-wheel time-slot-select"><span>AVAILABLE TIMES · 9:00 AM – 11:00 PM</span>
            <select aria-label="Reservation time" value={timeLabel} onChange={(event) => setTimeLabel(event.target.value)}>
              {timeSlots.map((slot) => <option key={slot} value={slot} disabled={Boolean(date && isTimeBooked(isoDate, slot))}>{slot}{date && isTimeBooked(isoDate, slot) ? ' · RESERVED' : ''}</option>)}
            </select>
          </label>
          <span className="calendar-selected">Occupied times are unavailable for the selected date.</span>
        </div>

        <div className="reservation-field calendar-field">
          <span className="reservation-field-label"><CalendarDays size={14}/> 04 · RESERVATION DATE</span>
          <div className="calendar-heading">
            <select aria-label="Month" value={month} onChange={(event) => { setMonth(Number(event.target.value)); setDate(''); }}>{monthNames.map((label, index) => <option value={index} key={label}>{label}</option>)}</select>
            <select aria-label="Year" value={year} onChange={(event) => { setYear(Number(event.target.value)); setDate(''); }}>{calendarYears.map((value) => <option key={value}>{value}</option>)}</select>
          </div>
          <div className="calendar-grid" role="group" aria-label="Choose reservation date">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <span className="calendar-weekday" key={`${day}-${index}`}>{day}</span>)}
            {Array.from({ length: firstDay }, (_, index) => <span className="calendar-empty" key={`empty-${index}`} />)}
            {Array.from({ length: days }, (_, index) => index + 1).map((day) => <button type="button" key={day} disabled={isPastDate(day)} className={`calendar-day${date === String(day) ? ' selected' : ''}`} onClick={() => { setDate(String(day)); setError(''); }}>{day}</button>)}
          </div>
          <span className="calendar-selected">{date ? `${monthNames[month]} ${date}, ${year}` : 'Select a date from the calendar'}</span>
        </div>

        <div className="reservation-readonly-grid">
          <div className="reservation-readonly-card"><span className="reservation-field-label"><Hash size={13}/> 05 · TABLE NUMBER</span><strong>Assigned after confirmation</strong></div>
          <div className="reservation-readonly-card"><span className="reservation-field-label"><Hash size={13}/> 06 · RESERVATION NUMBER</span><strong>{nextReservationNumber}</strong></div>
        </div>
        {error && <p className="reservation-error" role="alert">{error}</p>}
        <button className="button-primary reservation-submit" type="submit">Confirm reservation</button>
      </form>

      <form className="reservation-lookup" onSubmit={lookup}>
        <div><span className="reservation-field-label"><Search size={13}/> ALREADY RESERVED?</span><p>Look up your saved reservation using its reservation number.</p></div>
        <div className="reservation-lookup-controls"><input value={lookupNumber} onChange={(event) => { setLookupNumber(event.target.value.toUpperCase()); setLookupError(''); }} placeholder="GT-XXXXXXXX" aria-label="Reservation number"/><button className="glass-button" type="submit">Find reservation</button></div>
        {lookupError && <p className="reservation-error" role="alert">{lookupError}</p>}
      </form>
    </section>
  );
}

export function ReservationPage() {
  return <ReservationForm />;
}

export function ReservationConfirmationPage() {
  const { reservation } = useReservation();
  if (!reservation) return <section className="route-page reservation-confirm-page"><h1 className="route-page-title">No reservation found</h1><Link className="button-primary" to="/reservation">Make a reservation</Link></section>;
  return (
    <section className="route-page reservation-confirm-page" aria-labelledby="confirmed-title">
      <CheckCircle2 className="confirmation-icon" size={48}/>
      <div className="intro-kicker">THE GRAND TABLE</div>
      <h1 className="route-page-title" id="confirmed-title">RESERVATION CONFIRMED</h1>
      <p className="reservation-intro">Your table has been assigned. Your reservation details are below.</p>
      <div className="confirmation-number-card"><span>REFERENCE NUMBER</span><strong>{reservation.reservationNumber}</strong></div>
      <div className="confirmation-summary">
        <div><span>GUEST NAME</span><strong>{reservation.name}</strong></div>
        <div><span>GUESTS</span><strong>{reservation.guests}</strong></div>
        <div><span>DATE</span><strong>{reservation.dateLabel}</strong></div>
        <div><span>TIME</span><strong>{reservation.timeLabel}</strong></div>
        <div><span>TABLE NUMBER</span><strong>Table {reservation.tableNumber}</strong></div>
        <div><span>RESERVATION NUMBER</span><strong>{reservation.reservationNumber}</strong></div>
      </div>
      <Link className="button-primary" to="/my-reservation">View my reservation</Link>
    </section>
  );
}

export function MyReservationPage() {
  const location = useLocation();
  const { reservation, findReservation } = useReservation();
  const selectedReservation = location.state?.reservationNumber ? findReservation(location.state.reservationNumber) : reservation;
  if (!selectedReservation) return <section className="route-page"><h1 className="route-page-title">MY RESERVATION</h1><p>No saved reservation was found.</p><Link className="button-primary" to="/reservation">Reserve a table</Link></section>;
  return (
    <section className="route-page my-reservation-page" aria-labelledby="my-reservation-title">
      <div className="intro-kicker">YOUR VISIT TO THE GRAND TABLE</div>
      <h1 className="route-page-title" id="my-reservation-title">MY RESERVATION</h1>
      <p className="reservation-intro">Keep these details handy for your visit.</p>
      <p className="reservation-intro">Reserve a table to experience the pinnacle of fine dining.</p>
      <div className="confirmation-number-card"><span>RESERVATION NUMBER</span><strong>{selectedReservation.reservationNumber}</strong></div>
      <div className="confirmation-summary">
        <div><span>GUEST NAME</span><strong>{selectedReservation.name}</strong></div>
        <div><span>GUESTS</span><strong>{selectedReservation.guests}</strong></div>
        <div><span>DATE</span><strong>{selectedReservation.dateLabel}</strong></div>
        <div><span>TIME</span><strong>{selectedReservation.timeLabel}</strong></div>
        <div><span>TABLE NUMBER</span><strong>Table {selectedReservation.tableNumber}</strong></div>
        <div><span>LOCATION</span><strong>The Grand Table</strong></div>
      </div>
    </section>
  );
}

export function AllReservationsPage() {
  const { reservations } = useReservation();
  const [expanded, setExpanded] = useState(null);
  const ordered = [...reservations].sort((a, b) => new Date(`${a.date} ${a.timeLabel}`).getTime() - new Date(`${b.date} ${b.timeLabel}`).getTime());
  return (
    <section className="route-page all-reservations-page" aria-labelledby="all-reservations-title">
      <div className="intro-kicker route-entrance">THE GRAND TABLE · BOOKING REGISTER</div>
      <h1 className="route-page-title route-entrance" id="all-reservations-title">ALL RESERVATIONS</h1>
      <p className="reservation-intro route-entrance">Explore occupied tables and reservation times.</p>
      {ordered.length === 0 ? <div className="reservation-empty-state">No reservations have been made yet.</div> : (
        <div className="all-reservations-grid">
          {ordered.map((item) => (
            <article className={`public-reservation-card${expanded === item.reservationNumber ? ' expanded' : ''}`} key={item.reservationNumber}>
              <button type="button" className="public-reservation-trigger" onClick={() => setExpanded(expanded === item.reservationNumber ? null : item.reservationNumber)} aria-expanded={expanded === item.reservationNumber}>
                <strong>{String(item.sequence).padStart(2, '0')}</strong>
                <span>RESERVATION</span>
                <small>{item.dateLabel} · {item.timeLabel}</small>
              </button>
              {expanded === item.reservationNumber && (
                <div className="public-reservation-details">
                  <div><span>RESERVATION NUMBER</span><strong>{item.reservationNumber}</strong></div>
                  <div><span>TABLE NUMBER</span><strong>Table {item.tableNumber}</strong></div>
                  <div><span>TIME</span><strong>{item.dateLabel} · {item.timeLabel}</strong></div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
      <p className="demo-disclaimer">Demonstration reservation register. Reservations are stored in this browser only.</p>
    </section>
  );
}
