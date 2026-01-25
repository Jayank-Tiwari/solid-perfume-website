import { Product } from "@/data/products";
import Link from "next/link"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({product}: ProductCardProps){
    return(
        <Link href={`/product/${product.id}`}>
        <div className="border rounded-lg p-4 hover:shadow-md transition">
      <div className="h-40 bg-gray-200 mb-4 rounded"></div>
      <h2 className="font-semibold">{product.name}</h2>
      <p className="text-gray-600">{product.price}</p>
      </div>
      </Link>
    )
}