import ItemProductos from "./ItemProductos";

const ListaProductos = ({ productos, onAddToCart }) => {
  return (
    <>
      <h2>Lista de productos</h2>
      {productos.map(producto => (
        <ItemProductos
         key={producto.id}
         producto={producto}
         onAddToCart={onAddToCart} />
      ))}
    </>
  );
};

export default ListaProductos;

