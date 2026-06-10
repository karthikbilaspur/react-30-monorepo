import type { CartItem } from '../App'

type Props = {
  items: CartItem[]
  total: number
  onUpdateQty: (id: number, qty: number) => void
  onClose: () => void
}

export function Cart({ items, total, onUpdateQty, onClose }: Props) {
  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        {items.length === 0? (
          <p className="empty">Cart is empty</p>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <span className="item-icon">{item.image}</span>
                  <div className="item-details">
                    <div className="item-name">{item.name}</div>
                    <div className="item-price">₹{item.price}</div>
                  </div>
                  <div className="qty-controls">
                    <button onClick={() => onUpdateQty(item.id, item.qty - 1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-footer">
              <div className="total">
                <span>Total:</span>
                <strong>₹{total}</strong>
              </div>
              <button className="checkout-btn">Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
