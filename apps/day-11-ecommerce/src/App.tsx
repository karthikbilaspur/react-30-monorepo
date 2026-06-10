import { useState } from 'react'
import { ProductList } from './components/ProductList'
import { Cart } from './components/Cart'
import { Header } from './components/Header'
import './styles.css'

export type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
}

export type CartItem = Product & { qty: number }

const mockProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 2999, image: '🎧', category: 'Electronics' },
  { id: 2, name: 'Cotton T-Shirt', price: 799, image: '👕', category: 'Clothing' },
  { id: 3, name: 'Coffee Mug', price: 399, image: '☕', category: 'Home' },
  { id: 4, name: 'Notebook Set', price: 299, image: '📓', category: 'Stationery' },
  { id: 5, name: 'Bluetooth Speaker', price: 1899, image: '🔊', category: 'Electronics' },
  { id: 6, name: 'Water Bottle', price: 599, image: '🍶', category: 'Home' },
]

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) {
        return prev.map(i => i.id === product.id? {...i, qty: i.qty + 1 } : i)
      }
      return [...prev, {...product, qty: 1 }]
    })
  }

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(i => i.id!== id))
    } else {
      setCart(prev => prev.map(i => i.id === id? {...i, qty } : i))
    }
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <div className="app">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(!isCartOpen)} />
      
      <main>
        <ProductList products={mockProducts} onAddToCart={addToCart} />
      </main>

      {isCartOpen && (
        <Cart 
          items={cart} 
          total={cartTotal}
          onUpdateQty={updateQty}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </div>
  )
}