import { ArrowUpRight, Camera, Mail, Phone, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const guestReviews = [
  {
    name: 'Aarav M.',
    rating: 5,
    review: 'A beautifully considered evening. The flavours felt thoughtful without being complicated, and the atmosphere made the whole experience feel special.',
    timestamp: '12 November 2026 · 7:42 PM'
  },
  {
    name: 'Mira S.',
    rating: 5,
    review: 'The menu has a lovely balance of familiar ingredients and unexpected combinations. The dessert was a particularly memorable finish.',
    timestamp: '08 November 2026 · 8:16 PM'
  },
  {
    name: 'Dev R.',
    rating: 4,
    review: 'Warm lighting, a relaxed setting and dishes that arrive looking as considered as they taste. A very enjoyable dinner.',
    timestamp: '02 November 2026 · 9:05 PM'
  },
  {
    name: 'Ananya K.',
    rating: 5,
    review: 'A lovely place for a long dinner. There is care in the presentation, but the food still feels inviting and generous.',
    timestamp: '26 October 2026 · 6:58 PM'
  },
  {
    name: 'Ishaan P.',
    rating: 5,
    review: 'The flavours were distinctive, the setting was elegant, and the evening never felt rushed. I would happily come back.',
    timestamp: '19 October 2026 · 8:31 PM'
  }
];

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
  return (
    <section className="route-page reviews-page" aria-labelledby="reviews-title">
      <div className="intro-kicker route-entrance">FROM OUR GUESTS</div>
      <h1 className="route-page-title route-entrance" id="reviews-title">Reviews</h1>
      <p className="reviews-intro route-entrance">A few words from the table.</p>
      <div className="reviews-grid">
        {guestReviews.map((review, index) => (
          <article className="review-glass-card" key={review.name} style={{ '--review-index': index }}>
            <div className="review-card-top">
              <h2>{review.name}</h2>
              <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <Star key={starIndex} size={15} fill={starIndex < review.rating ? 'currentColor' : 'none'} />
                ))}
              </div>
            </div>
            <p className="review-quote">“{review.review}”</p>
            <time className="review-time">{review.timestamp}</time>
          </article>
        ))}
      </div>
      <p className="demo-disclaimer">Fictional reviews created for this demonstration website.</p>
    </section>
  );
}

const branchLocations = [
  {
    name: 'Vellore',
    landmark: 'Vellore Fort',
    description: 'A storied granite fort with a broad moat and the historic Jalakandeswarar Temple at its heart.',
    image: 'https://cdn.tripuntold.com/media/photos/location/2020/11/26/190698f2-9768-4bec-b2b0-95e7cbc1b112.jpg',
    alt: 'Historic stone ramparts and moat of Vellore Fort',
    imageCredit: 'Image: TripUntold'
  },
  {
    name: 'Chennai',
    landmark: 'Marina Beach & Lighthouse',
    description: 'A celebrated stretch of the Coromandel Coast, known for its long shoreline and landmark lighthouse.',
    image: 'https://th-i.thgim.com/public/incoming/875w9e/article65807270.ece/alternates/FREE_660/LOCKDOWN%20CURFEW%20DESERTED%20LOOK%20ROADS%20LIGHT%20HOUSE.jpg',
    alt: 'Marina Beach coastline and lighthouse in Chennai',
    imageCredit: 'Image: The Hindu'
  },
  {
    name: 'Kanchipuram',
    landmark: 'Kailasanathar Temple',
    description: 'An ancient Pallava-era sandstone temple, admired for its sculpted stonework and Dravidian architecture.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/7th_century_Sri_Kailashnathar_Temple_Kanchipuram_Tamil_Nadu_India_01_%2813%29.jpg',
    alt: 'Sandstone architecture of Kailasanathar Temple in Kanchipuram',
    imageCredit: 'Image: Wikimedia Commons'
  },
  {
    name: 'Madurai',
    landmark: 'Meenakshi Amman Temple',
    description: 'A landmark of the city, renowned for its towering, richly sculpted gopurams and vibrant temple complex.',
    image: 'https://files.hdfcfund.com/s3fs-public/inline-images/Meenakshi%20Amman%20Temple%2C%20Madurai%2C%20Tamil%20Nadu.jpg',
    alt: 'Ornate gopuram of Meenakshi Amman Temple in Madurai',
    imageCredit: 'Image: HDFC Mutual Fund'
  }
];

export function BranchesPage() {
  return (
    <section className="route-page branches-page" aria-labelledby="branches-title">
      <div className="intro-kicker route-entrance">SOUTH INDIA · FOUR DESTINATIONS</div>
      <h1 className="route-page-title route-entrance" id="branches-title">Our Branches</h1>
      <p className="branches-intro route-entrance">Four destinations. One experience in fine dining.</p>
      <div className="branch-location-list">
        {branchLocations.map((branch, index) => (
          <article className="branch-location-card menu-item-card" key={branch.name} style={{ '--branch-index': index }}>
            <img className="branch-location-image" src={branch.image} alt={branch.alt} loading="lazy" />
            <div className="branch-location-content">
              <span className="branch-location-index">0{index + 1} · THE GRAND TABLE</span>
              <h2>{branch.name}</h2>
              <h3>{branch.landmark}</h3>
              <p>{branch.description}</p>
              <small className="branch-image-credit">{branch.imageCredit}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ReservationPage() {
  return <ContentPage eyebrow="AN EVENING TO REMEMBER" title="Reservations" />;
}

const contactMethods = [
  { label: 'EMAIL', value: 'hello@thegrandtable.example', href: 'mailto:hello@thegrandtable.example', Icon: Mail },
  { label: 'PHONE', value: '+91 00000 00000', href: 'tel:+910000000000', Icon: Phone },
  { label: 'INSTAGRAM', value: '@thegrandtable.demo', href: 'https://www.instagram.com/thegrandtable.demo', Icon: Camera },
  { label: 'FACEBOOK', value: 'facebook.com/thegrandtable.demo', href: 'https://www.facebook.com/thegrandtable.demo', Icon: Users }
];

export function ContactPage() {
  return (
    <section className="route-page contact-page" aria-labelledby="contact-title">
      <div className="intro-kicker route-entrance">THE GRAND TABLE</div>
      <h1 className="route-page-title route-entrance" id="contact-title">Contact</h1>
      <p className="contact-intro route-entrance">We would be pleased to hear from you.</p>
      <div className="contact-glass-grid">
        {contactMethods.map(({ label, value, href, Icon }, index) => (
          <a className="contact-glass-card" href={href} key={label} style={{ '--contact-index': index }} target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noreferrer' : undefined}>
            <span className="contact-icon"><Icon size={19} strokeWidth={1.6} /></span>
            <span className="contact-card-copy">
              <span className="contact-label">{label}</span>
              <span className="contact-value">{value}</span>
            </span>
            <ArrowUpRight className="contact-arrow" size={17} />
          </a>
        ))}
      </div>
      <p className="demo-disclaimer">Fictional contact details created for this demonstration website.</p>
    </section>
  );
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
