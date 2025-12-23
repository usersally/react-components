import product from '../product.json'

export default function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="product-image"
    />
  )
}
