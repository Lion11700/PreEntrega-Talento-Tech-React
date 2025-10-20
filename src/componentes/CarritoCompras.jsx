import { useCart } from '../context/CartContext'

function CarritoCompras() {
  const { carrito, quitarDelCarrito, actualizarCantidad, totalItems } = useCart()

  const handleChange = (id, e) => {
    const val = Number(e.target.value)
    if (val <= 0) return
    actualizarCantidad(id, val)
  }

  return (
    <div className="bg-light p-3 rounded shadow-sm" style={{background: 'transparent'}}>
      <h2 className="text-center mb-3">🛒 Carrito de Compras</h2>
      {carrito.length === 0 ? (
        <p className="text-muted">Tu carrito está vacío</p>
      ) : (
        <div>
          <p className="footer-small">Total de artículos: {totalItems}</p>
          {carrito.map((producto) => (
            <div className="card mb-3 shadow-sm" key={producto.id}>
              <div className="card-body d-flex justify-content-between align-items-center">
                <div style={{maxWidth: '60%'}}>
                  <h5 className="card-title">{producto.title}</h5>
                  <p className="card-text mb-1">Precio: ${producto.price}</p>
                  <p className="fw-bold">Total: ${producto.price * producto.cantidad}</p>
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <input type="number" min="1" value={producto.cantidad} onChange={(e) => handleChange(producto.id, e)} className="form-control" style={{width: '80px'}} />
                    <button className="btn btn-sm btn-outline-danger" onClick={() => quitarDelCarrito(producto.id)}>Eliminar</button>
                  </div>
                </div>
                <img
                  src={producto.images?.[0]}
                  alt={producto.title}
                  width="100"
                  className="rounded"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CarritoCompras;