function Avatar({ nombre, imagen }) {
    return (
        <div className="col-md-4 text-center mb-4">
            <img
                src={imagen}
                alt={nombre}
                className="rounded-circle shadow mb-3"
                width="160"
                height="160"
                style={{ objectFit: "cover" }}
            />
            <h5 className="fw-semibold">{nombre}</h5>
        </div>
    );
}

export default Avatar;