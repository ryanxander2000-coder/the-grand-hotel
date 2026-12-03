import { Plus } from 'lucide-react';
import { menuCategories, getMenuImage } from '../data/menuItems';
import usePreOrder from '../hooks/usePreOrder';

function MenuPage() {
  const { addItem, items } = usePreOrder();

  return (
    <div className="menu-page">
      <section className="menu-hero">
        <div className="menu-hero-shade" />
        <div className="menu-hero-content">
          <span className="menu-kicker">THE GRAND TABLE · A SEASONAL SELECTION</span>
          <h1>MENU</h1>
          <p>Thoughtful ingredients. A table made for lingering.</p>
        </div>
      </section>

      <nav className="menu-course-nav" aria-label="Menu courses">
        {menuCategories.map((category) => (
          <a className="menu-course-link" href={`#${category.id}`} key={category.id}>
            {category.name}
          </a>
        ))}
      </nav>

      <div className="menu-categories">
        {menuCategories.map((category) => (
          <section className="menu-category" id={category.id} key={category.id}>
            <header className="menu-category-heading">
              <span className="menu-kicker">THE GRAND TABLE</span>
              <h2>{category.name}</h2>
              <span className="menu-category-rule" />
            </header>

            <div className="menu-item-grid">
              {category.items.map((item) => (
                <article className="menu-item-card" key={item.id}>
                  <img
                    className="menu-item-image"
                    src={getMenuImage(item.image)}
                    alt={item.name}
                    loading="lazy"
                  />
                  <div className="menu-item-content">
                    <div className="menu-item-heading">
                      <h3>{item.name}</h3>
                      <span className="menu-item-price">{formatPrice(item.price)}</span>
                    </div>
                    <p>{item.description}</p>
                    <button
                      type="button"
                      className="glass-button preorder-add"
                      onClick={() => addItem(item.id)}
                      aria-label={`Add ${item.name} to Pre-order${items[item.id] ? `, currently ${items[item.id]} selected` : ''}`}
                    >
                      <Plus size={15} aria-hidden="true" />
                      Add to Pre-order
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
}

export default MenuPage;
