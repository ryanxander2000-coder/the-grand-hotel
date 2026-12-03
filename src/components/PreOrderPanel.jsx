import { useEffect } from 'react';
import { Minus, Plus, ShoppingBasket, Trash2, X } from 'lucide-react';
import { menuItems, getMenuImage } from '../data/menuItems';
import usePreOrder from '../hooks/usePreOrder';

function PreOrderPanel() {
  const { items, count, total, isOpen, open, close, removeItem, setQuantity } = usePreOrder();
  const selectedItems = menuItems.filter((item) => items[item.id]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [close, isOpen]);

  if (count === 0) return null;

  return (
    <>
      <button
        className="preorder-floater glass-button"
        onClick={isOpen ? close : open}
        aria-label={`${isOpen ? 'Close' : 'Open'} pre-order summary, ${count} selected items`}
      >
        <ShoppingBasket size={20} aria-hidden="true" />
        <span className="preorder-count-badge" aria-live="polite">{count}</span>
      </button>

      {isOpen && (
        <div className="preorder-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) close();
        }}>
          <section
            className="preorder-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preorder-title"
          >
            <header className="preorder-panel-header">
              <div>
                <span className="menu-kicker">YOUR SELECTION</span>
                <h2 id="preorder-title">Pre-order food items</h2>
                <p>{count} {count === 1 ? 'item' : 'items'} selected</p>
              </div>
              <button className="preorder-icon-button glass-button" onClick={close} aria-label="Close pre-order summary">
                <X size={20} />
              </button>
            </header>

            <div className="preorder-list">
              {selectedItems.map((item) => (
                <article className="preorder-line-item" key={item.id}>
                  <img src={getMenuImage(item.image, 180)} alt="" />
                  <div className="preorder-line-copy">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)} each</p>
                    <div className="preorder-quantity-control" aria-label={`Quantity for ${item.name}`}>
                      <button
                        className="preorder-icon-button glass-button"
                        onClick={() => setQuantity(item.id, items[item.id] - 1)}
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus size={14} />
                      </button>
                      <span aria-live="polite">{items[item.id]}</span>
                      <button
                        className="preorder-icon-button glass-button"
                        onClick={() => setQuantity(item.id, items[item.id] + 1)}
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="preorder-line-total">
                    <strong>{formatPrice(item.price * items[item.id])}</strong>
                    <button className="preorder-remove glass-button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <footer className="preorder-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </footer>
            <p className="preorder-note">This selection is saved in this browsing session only.</p>
          </section>
        </div>
      )}
    </>
  );
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
}

export default PreOrderPanel;
