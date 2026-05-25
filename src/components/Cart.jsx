import React from 'react'

const Cart = ({ cart }) => {

  const totalPrice = cart.reduce((acc, item) => {

    const price = Number(item.Price.replace('$', ''))

    return acc + (price * item.quantity)

  }, 0)

  return (

    <div style={{ padding: '30px' }}>

      <h1>Cart Items</h1>

      {cart.length === 0 ? (

        <h3>No items in cart</h3>

      ) : (

        <>
          {cart.map((item, index) => {

            const price = Number(item.Price.replace('$', ''))

            return (

              <div
                key={index}
                style={{
                  border: '1px solid gray',
                  margin: '20px',
                  padding: '20px',
                  width: '300px'
                }}
              >

                <img
                  src={item.image}
                  alt={item.Name}
                  width="150px"
                />

                <h3>{item.Name}</h3>

                <p>Price : ${price}</p>

                <p>Quantity : {item.quantity}</p>

                <h4>
                  Total : ${price * item.quantity}
                </h4>

              </div>
            )
          })}

          <h2>
            Grand Total : ${totalPrice}
          </h2>
        </>
      )}

    </div>
  )
}

export default Cart