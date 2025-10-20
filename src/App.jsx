import { Link, Routes, Route } from 'react-router-dom'
import ListaProductos from './componentes/ListaProductos'
import CarritoCompras from './componentes/CarritoCompras'
import { useCart } from './context/CartContext'

function App() {
  const { totalItems } = useCart()

  return (
    <>
    <div className="d-flex flex-column">
    <div className="d-flex flex-row justify-content-start sticky-top">
      <nav className="navbar navbar-dark px-3 shadow-sm">
        <div className="container">
          <Link to="/" className="navbar-brand mb-0 h1 text-white text-decoration-none">🛍️ Mi Tienda React</Link>
          <div className="d-flex align-items-center">
            <Link to="/cart" className="text-white d-flex align-items-center text-decoration-none">
              <i className="bi bi-cart4 me-2 fs-4"></i>
              <span className="badge bg-danger rounded-pill fs-6">{totalItems}</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="hero d-flex justify-content-between align-items-center">
          <div>
            <h1 className="mb-0 text-light">Bienvenido a Mi Tienda</h1>
            <p className="mb-0 footer-small">Explora productos seleccionados y consigue las mejores ofertas.</p>
          </div>
          <div className="d-flex">
            <Link to="/" className="btn btn-outline-light me-2 mx-2">Inicio</Link>
            <Link to="/cart" className="btn btn-primary mx-2">Ver carrito</Link>
          </div>
        </div>
    </div>
    </div>
        <Routes>
          <Route path="/" element={<ListaProductos />} />
          <Route path="/cart" element={<CarritoCompras />} />
        </Routes>
      </div>
    </>
  )
}

export default App
