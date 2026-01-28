import { useRef, useState } from "react";
import SimpleReactValidator from "simple-react-validator";

const FormProductos = ({ onAddProduct }) => {
  const [, forceUpdate] = useState();
  const validator = useRef(
    new SimpleReactValidator({
      className: "text-danger",
      messages: {
        required: "Este campo es obligatorio",
        numeric: "Debe ser un número válido"
      }
    })
  );

  const [producto, setProductos] = useState({
    nombre: "",
    precio: ""
  });

  const handleChange = e => {
    setProductos({
      ...producto,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (validator.current.allValid()) {
      onAddProduct(producto);
      setProductos({ nombre: "", precio: "" });
      validator.current.hideMessages();
    } else {
      validator.current.showMessages();
      forceUpdate(1);
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        Agregar producto
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit} noValidate>
          {/* Campo nombre */}
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={producto.nombre}
              onChange={handleChange}
              className={`form-control ${
                validator.current.message(
                  "nombre",
                  producto.nombre,
                  "required"
                )
                  ? "is-invalid"
                  : ""
              }`}
            />
            {validator.current.message(
              "nombre",
              producto.nombre,
              "required"
            )}
          </div>

          {/* campo precio */}
          <div className="mb-3">
            <label className="form-label">Precio</label>
            <input
              type="text"
              name="precio"
              value={producto.precio}
              onChange={handleChange}
              className={`form-control ${
                validator.current.message(
                  "precio",
                  producto.precio,
                  "required|numeric"
                )
                  ? "is-invalid"
                  : ""
              }`}
            />
            {validator.current.message(
              "precio",
              producto.precio,
              "required|numeric"
            )}
          </div>

          <button className="btn btn-success w-100" type="submit">
            Agregar Producto
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormProductos;


