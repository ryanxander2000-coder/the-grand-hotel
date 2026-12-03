import { Link } from 'react-router-dom';

function ContentPage({ eyebrow, title }) {
  return (
    <section className="intro-section route-page">
      <div className="intro-kicker">{eyebrow}</div>
      <h1 className="route-page-title">{title}</h1>
      <p>This page is coming soon. Please check back later.</p>
    </section>
  );
}

export function ReviewsPage() {
  return <ContentPage eyebrow="FROM OUR GUESTS" title="Reviews" />;
}

export function BranchesPage() {
  return <ContentPage eyebrow="SOUTH INDIA · FOUR DESTINATIONS" title="Branches" />;
}

export function ReservationPage() {
  return <ContentPage eyebrow="AN EVENING TO REMEMBER" title="Reservations" />;
}

export function ContactPage() {
  return <ContentPage eyebrow="THE GRAND TABLE" title="Contact" />;
}

export function NotFoundPage() {
  return (
    <section className="intro-section route-page">
      <div className="intro-kicker">THE GRAND TABLE</div>
      <h1 className="route-page-title">Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="button-primary route-home-link">Return home</Link>
    </section>
  );
}
