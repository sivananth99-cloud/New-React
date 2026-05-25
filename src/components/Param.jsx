import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

const Param = ({ product, addToCart }) => {

  const { id } = useParams()

  const [count, setCount] = useState(1)

  const increase = () => {
    setCount(count + 1)
  }

  const decrease = () => {
    if (count > 1) {
      setCount(count - 1)
    }
  }

  const stu = product.find((p) => p.id === id)

  if (!stu) {
    return <h2>Product Not Found</h2>
  }

  const handleAdd = () => {

    const cartItem = {
      ...stu,
      quantity: count
    }

    addToCart(cartItem)
  }

  return (

    <div style={{ padding: '40px' }}>

      <img
        src={stu.image}
        alt={stu.Name}
        width="250px"
      />

      <h2>{stu.Name}</h2>

      <h3>{stu.Price}</h3>

      <div style={{ margin: '20px 0' }}>

        <button onClick={decrease}>-</button>

        <span style={{ margin: '15px' }}>
          {count}
        </span>

        <button onClick={increase}>+</button>

      </div>

      <button onClick={handleAdd}>
        Add To Cart
      </button>

    </div>
  )
}

export default Param