type Props = {
  cartCount: number
  onCartClick: () => void
}

export function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <h1>Day 11 - Mini Store</h1>
      <button className="cart-btn" onClick={onCartClick}>
        🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
      </button>
    </header>
  )
}