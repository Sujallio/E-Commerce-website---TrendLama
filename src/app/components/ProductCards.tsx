"use client"

import Link from "next/dist/client/link"
import Image from "next/image"
import { ProductType } from "../types"
import { useState } from "react"

const ProductCards = ({product}: {product: ProductType}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])

  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-[2/3] bg-gray-100 cursor-pointer hover:opacity-90 transition">
          <Image 
            src={product.images[selectedColor]} 
            alt={product.name} 
            fill 
            className="object-cover" 
          />
        </div>
      </Link>
      <div className="p-4">
        <h3 className="font-semibold text-sm truncate">{product.name}</h3>
        <p className="text-gray-600 text-xs mt-1">${product.price}</p>
        <div className="flex gap-2 mt-3">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-4 h-4 rounded-full border-2 transition ${
                selectedColor === color
                  ? "border-black scale-110"
                  : "border-gray-300"
              }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductCards
