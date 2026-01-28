import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs, addDoc } from "firebase/firestore";
import FormProductos from "./componentes/FormProductos";
import ListaProductos from "./componentes/ListaProductos";
import RegistroU from "./componentes/RegistroU";
import Login from "./componentes/Login";





function App() {
  const [user, setUser] = useState(null);           // estado del usuario
  const [productos, setProductos] = useState([]);   // productos desde Firestore
  const [cart, setCart] = useState([]);             // carrito de compras
  const [showLogin, setShowLogin] = useState(true); // controla qué formulario mostrar



  // Escuchar cambios en el login
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        console.log("Usuario logueado:", currentUser.email);
        setUser(currentUser);
        fetchProducts(); // solo se cargan agregan a lista si hay usuario registrado
      } else {
        console.log("No hay usuario registrado");
        setUser(null);
        setProductos([]); // limpiar productos si se desloguea
      }
    });

    return () => unsubscribe();
  }, []);

  // Leer productos desde Firestore
  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "productos"));
    const productosFirestore = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log(" Productos desde Firestore:", productosFirestore);
    setProductos(productosFirestore);
  };

  // Agregar producto a Firestore
  const addProduct = async (producto) => {
    if (!user) return alert("Debes iniciar sesión para agregar productos");

    try {
      const docRef = await addDoc(collection(db, "productos"), {
        nombre: producto.nombre,
        precio: Number(producto.precio)
      });
      setProductos([...productos, { ...producto, id: docRef.id }]);
    } catch (error) {
      console.error("Error al agregar producto:", error);
    }
  };

  // Agregar producto al carrito
  const addToCart = producto => {
  setCart([...cart, producto]);
  setTimeout(() => {
    document.getElementById("carrito").scrollIntoView({ behavior: "smooth" });
  }, 100);
};

  
  // Cerrar sesión
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setCart([]);
    setProductos([]);
  };

  return (
    <div className="container mt-4">
      <h1>Libreria</h1>

      {!user ? (
        <div>
          {/* Mostrar solo un formulario a la vez */}
          {showLogin ? <Login /> : <RegistroU />}

          <p className="mt-3">
            {showLogin
              ? "¿No tienes cuenta? "
              : "¿Ya tienes cuenta? "}
            <button
              className="btn btn-link p-0"
              onClick={() => setShowLogin(!showLogin)}
            >
              {showLogin ? "Regístrate" : "Inicia sesión"}
            </button>
          </p>
        </div>
      ) : (
        <>
          <p>Bienvenido {user.email} </p>
          <button className="btn btn-danger mb-3" onClick={handleLogout}>
            Cerrar sesión
          </button>

          {/* Formulario y lista protegidos */}
          <FormProductos onAddProduct={addProduct} />
          <ListaProductos productos={productos} onAddToCart={addToCart} />

          {/* Carrito */}
          <h2 className="mt-4">🛒 Carrito</h2>
          <p>Total de productos: {cart.length}</p>
          <ul className="list-group">
            {cart.map((item, index) => (
              <li key={index} className="list-group-item">
                {item.nombre} - ${item.precio}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;







