import Avatar from "./Avatar";

function Props() {
    return (
        <div className="container py-5">

            {/* TÍTULO */}
            <div className="text-center mb-4">
                <h1 className="fw-bold">Props React</h1>
            </div>

            {/* DESCRIPCIÓN */}
            <div className="row justify-content-center mb-5">
                <div className="col-md-8 text-center text-muted">
                    <p>
                        Este componente demuestra el uso de <strong>props</strong> en React.
                        Cada Avatar recibe datos desde el componente padre, permitiendo
                        reutilizar el mismo componente con diferente información.
                    </p>
                </div>
            </div>

            {/* AVATARES */}
            <div className="row justify-content-center">

                <Avatar
                    nombre="Katsuko Saruhashi"
                    imagen="https://tse4.mm.bing.net/th/id/OIP.Bx0q-H6wQHozqzCNbflXPQHaFj?pid=Api&P=0&h=180"
                />

                <Avatar
                    nombre="Aklilu Lemma"
                    imagen="https://tse3.mm.bing.net/th/id/OIP.ck8o_E6SbY_GkvCFduTL2AHaKe?pid=Api&P=0&h=180"
                />

                <Avatar
                    nombre="Lin Lanying"
                    imagen="https://awis.org/wp-content/uploads/Lin_Lanying.jpeg"
                />

            </div>

        </div>
    );
}

export default Props;