import React from 'react'

export const Header = () => {
    return (
        <header>
            <nav className="navbar navbar-dark bg-dark">
                <div className='container'>
                    <div>
                        <a className="navbar-brand">Productos Carrito de Compras</a>
                        <h6 className="text">Maquetación Carro de compras</h6>
                    </div>
                    <form className="d-inline-flex">
                        <input className="form-control mr-sm-2" type="search" placeholder="Busca un producto..." aria-label="Search"></input>
                        <button className="btn btn-primary my-2 my-sm-0 boton1" type="submit">Buscar</button>
                    </form>
                </div>
            </nav>
        </header>
    )
}