import type { Product } from '../App'
import { ProductCard } from './ProductCard'

type Props = {
  products: Product[]
  onAddToCart: (product: Product) => void
}

export function ProductList({ products, onAddToCart }: Props) {
  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}
