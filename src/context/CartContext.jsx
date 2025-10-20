import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function useCart() {
  return useContext(CartContext)
}

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([])

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find(item => item.id === producto.id)
      if (existente) {
        return prev.map(item => item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
        )
      }
      return [...prev, { ...producto, cantidad: 1 }]
    })
  }

  const quitarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter(item => item.id !== id))
  }

  const actualizarCantidad = (id, cantidad) => {
    setCarrito((prev) => prev.map(item => item.id === id ? { ...item, cantidad } : item))
  }

  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0)

  const value = {
    carrito,
    agregarAlCarrito,
    quitarDelCarrito,
    actualizarCantidad,
    totalItems
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartContext
