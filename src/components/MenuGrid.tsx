import type { Dish } from '../data/menu'
import ProductCard from './ProductCard'

export default function MenuGrid({ dishes }: { dishes: Dish[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {dishes.map((d) => (
        <ProductCard key={d.id} dish={d} />
      ))}
    </div>
  )
}
