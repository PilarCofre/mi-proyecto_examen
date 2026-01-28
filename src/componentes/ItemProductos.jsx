const ItemProductos = ({ producto, onAddToCart }) => {
  return (
    <div>
      <p>
        {producto.nombre} - ${producto.precio}
      </p>
       <button onClick={() => onAddToCart(producto)}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemProductos;