import {useState, useEffect} from 'react';
import { useCart } from '../context/CartContext'

function ListaProductos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { agregarAlCarrito } = useCart()

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products?offset=0&limit=15")
    .then ((res) => res.json())
    .then ((data) => {
        setProductos(data)
        setLoading(false);
    })
    .catch (error => {
      console.error('Error al cargar los productos', error)
      setLoading(false)
    });
  },[]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-2">Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
  <h1 className="mb-4 text-light text-center">🛍️ Catálogo de Productos</h1>
  <div className="row g-4">
    {productos.map((producto) => (
      <div key={producto.id} className="col-12 col-sm-6 col-lg-3">
        <div className="card product-card h-100 shadow-sm">
          <img
            src={producto.images?.[0]}
            className="card-img-top"
            alt={producto.title}
            style={{ height: '200px', objectFit: 'cover' }}
          />
          <div className="card-body d-flex flex-column justify-content-between">
            <h5 className="product-title text-dark text-center">{producto.title}</h5>
            <p className="price mb-3 text-center">${producto.price}</p>
            <button
              className="btn btn-primary mt-auto"
              onClick={() => agregarAlCarrito(producto)}
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
)}

export default ListaProductos