function Productos() {
  const productos = [
    {
      id: 1,
      nombre: "Auriculares Bluetooth",
      precio: 159900,
      categoria: "Audio",
      imagen:
        "https://cdn.pixabay.com/photo/2023/04/01/21/50/headphones-7893161_1280.jpg"
    },
    {
      id: 2,
      nombre: "Teclado Mecánico",
      precio: 249000,
      categoria: "Periféricos",
      imagen:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
      id: 3,
      nombre: "Mouse Gamer",
      precio: 99000,
      categoria: "Accesorios",
      imagen:
        "https://m.media-amazon.com/images/I/61qm8VeNiPS._AC_SL1500_.jpg"
    },
    {
      id: 4,
      nombre: "Parlante Bluetooth",
      precio: 129900,
      categoria: "Audio",
      imagen:
        "https://static.vecteezy.com/system/resources/previews/024/065/894/non_2x/illustration-of-neon-light-sound-speakers-music-boxes-ai-generated-content-free-photo.jpg"
    },
    {
      id: 5,
      nombre: "Micrófono",
      precio: 200000,
      categoria: "Audio",
      imagen:
        "https://images.freejpg.com.ar/900/2105/microphone-F100031398.jpg"
    },
    {
      id: 6,
      nombre: "Cámara Web",
      precio: 179900,
      categoria: "Periféricos",
      imagen:
        "https://i5.walmartimages.com.mx/mg/gm/3pp/asr/3cf4f003-80dc-43c6-b82f-08216720cddb.298fc3f3b1e2be09575fc0a5932e2506.jpeg?odnHeight=2000&odnWidth=2000&odnBg=ffffff"
    }
  ];


  return (
    <div className="container mt-4">
      <div className="row">

        {/* PRODUCTOS */}
        <div className="col-md-8">
          <h4 className="mb-4">Productos</h4>

          <div className="row">
            {productos.map((producto) => (
              <div key={producto.id} className="col-md-6 mb-4">
                <div className="card h-100 shadow-sm">
                  <img
                    src={producto.imagen}
                    className="card-img-top"
                    alt={producto.nombre}
                  />

                  <div className="card-body">
                    <h5>{producto.nombre}</h5>
                    <p className="text-muted">
                      Categoría: {producto.categoria}
                    </p>

                    <h6 className="fw-bold">
                      COP ${producto.precio.toLocaleString()}
                    </h6>

                    <button className="btn btn-primary w-100 mt-2">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-header bg-primary text-white fw-bold">
              <i className="bi bi-plus-circle me-2"></i>
              Agregar producto
            </div>

            <div className="card-body">

              <div className="mb-3">
                <label className="form-label">
                  Nombre del producto
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: Auriculares Bluetooth"
                />
                <div className="form-text">
                  Nombre visible en la tarjeta.
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Precio (COP)
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="159900"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Stock
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Categoría
                </label>
                <select className="form-select">
                  <option>Selecciona una categoría</option>
                  <option>Audio</option>
                  <option>Periféricos</option>
                  <option>Accesorios</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  URL de imagen
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="https://..."
                />
                <div className="form-text">
                  Opcional. Si no se define, usa una imagen por defecto.
                </div>
              </div>

              <button className="btn btn-success w-100">
                Guardar producto
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Productos;
