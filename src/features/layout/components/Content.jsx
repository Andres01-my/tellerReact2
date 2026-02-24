import React from 'react'
import { ShoppingCart, Edit, Trash2 } from 'lucide-react'

export const Content = () => {
    return (
        <main className='container-fluid content bg-dark text-white' style={{ minHeight: '100vh' }}>
            <div className="row g-4 align-items-start">

                <div className="col-12 col-lg-8">
                    <div className="bg-dark border border-secondary rounded-3 p-4 shadow-lg">

                        <h5 className="fw-bold mb-4 text-light">
                            Productos Gamer <span className="text-muted fw-normal fs-6 ms-2">Mostrando productos</span>
                        </h5>

                        <div className="row g-3">

                            {/* Producto 1 */}
                            <div className="col-12 col-md-6">
                                <div className="bg-secondary border border-dark rounded-3 p-3 d-flex flex-column gap-2 h-100 shadow">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="position-relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1599669454699-248893623440?w=200&q=80"
                                                alt="Auriculares Gamer"
                                                className="rounded object-fit-cover flex-shrink-0"
                                                style={{ width: '100px', height: '100px' }}
                                            />
                                            <button className="btn btn-success btn-sm position-absolute bottom-0 end-0 m-1 shadow">
                                                <ShoppingCart size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 text-light">Auriculares Gamer</h6>
                                            <p className="fw-semibold mb-2 text-white">COP $399.900</p>
                                            <span className="badge bg-success">En stock</span>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-1">
                                        <button className="btn btn-sm btn-outline-light"> <Edit size={14} /> Editar</button>
                                        <button className="btn btn-sm btn-outline-danger"> <Trash2 size={14} /> Eliminar</button>
                                    </div>
                                </div>
                            </div>

                            {/* Producto 2 */}
                            <div className="col-12 col-md-6">
                                <div className="bg-secondary border border-dark rounded-3 p-3 d-flex flex-column gap-2 h-100 shadow">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="position-relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&q=80"
                                                alt="Teclado Mecánico Gamer"
                                                className="rounded object-fit-cover flex-shrink-0"
                                                style={{ width: '100px', height: '100px' }}
                                            />
                                            <button className="btn btn-success btn-sm position-absolute bottom-0 end-0 m-1 shadow">
                                                <ShoppingCart size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 text-light">Teclado Mecánico Gamer</h6>
                                            <p className="fw-semibold mb-2 text-white">COP $419.000</p>
                                            <span className="badge bg-warning text-dark">Pocas unidades</span>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-1">
                                        <button className="btn btn-sm btn-outline-light"> <Edit size={14} /> Editar</button>
                                        <button className="btn btn-sm btn-outline-danger"> <Trash2 size={14} /> Eliminar</button>
                                    </div>
                                </div>
                            </div>

                            {/* Producto 3 */}
                            <div className="col-12 col-md-6">
                                <div className="bg-secondary border border-dark rounded-3 p-3 d-flex flex-column gap-2 h-100 shadow">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="position-relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1527814050087-3793815479db?w=200&q=80"
                                                alt="Mouse Gamer"
                                                className="rounded object-fit-cover flex-shrink-0"
                                                style={{ width: '100px', height: '100px' }}
                                            />
                                            <button className="btn btn-success btn-sm position-absolute bottom-0 end-0 m-1 shadow">
                                                <ShoppingCart size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 text-light">Mouse Gamer</h6>
                                            <p className="fw-semibold mb-2 text-white">COP $99.000</p>
                                            <span className="badge bg-secondary text-white">Agotado</span>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-1">
                                        <button className="btn btn-sm btn-outline-light"> <Edit size={14} /> Editar</button>
                                        <button className="btn btn-sm btn-outline-danger"> <Trash2 size={14} /> Eliminar</button>
                                    </div>
                                </div>
                            </div>

                            {/* Producto 4 */}
                            <div className="col-12 col-md-6">
                                <div className="bg-secondary border border-dark rounded-3 p-3 d-flex flex-column gap-2 h-100 shadow">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="position-relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200&q=80"
                                                alt="Control Gamer"
                                                className="rounded object-fit-cover flex-shrink-0"
                                                style={{ width: '100px', height: '100px' }}
                                            />
                                            <button className="btn btn-success btn-sm position-absolute bottom-0 end-0 m-1 shadow">
                                                <ShoppingCart size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 text-light">Control Gamer</h6>
                                            <p className="fw-semibold mb-2 text-white">COP $169.000</p>
                                            <span className="badge bg-success">En stock</span>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-1">
                                        <button className="btn btn-sm btn-outline-light"> <Edit size={14} /> Editar</button>
                                        <button className="btn btn-sm btn-outline-danger"> <Trash2 size={14} /> Eliminar</button>
                                    </div>
                                </div>
                            </div>

                            {/* Producto 5 */}
                            <div className="col-12 col-md-6">
                                <div className="bg-secondary border border-dark rounded-3 p-3 d-flex flex-column gap-2 h-100 shadow">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="position-relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=200&q=80"
                                                alt="Monitor Gamer"
                                                className="rounded object-fit-cover flex-shrink-0"
                                                style={{ width: '100px', height: '100px' }}
                                            />
                                            <button className="btn btn-success btn-sm position-absolute bottom-0 end-0 m-1 shadow">
                                                <ShoppingCart size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 text-light">Monitor Gamer</h6>
                                            <p className="fw-semibold mb-2 text-white">COP $899.000</p>
                                            <span className="badge bg-success">En stock</span>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-1">
                                        <button className="btn btn-sm btn-outline-light"> <Edit size={14} /> Editar</button>
                                        <button className="btn btn-sm btn-outline-danger"> <Trash2 size={14} /> Eliminar</button>
                                    </div>
                                </div>
                            </div>

                            {/* Producto 6 */}
                            <div className="col-12 col-md-6">
                                <div className="bg-secondary border border-dark rounded-3 p-3 d-flex flex-column gap-2 h-100 shadow">
                                    <div className="d-flex gap-3 align-items-start">
                                        <div className="position-relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=200&q=80"
                                                alt="SSD Gamer 1TB"
                                                className="rounded object-fit-cover flex-shrink-0"
                                                style={{ width: '100px', height: '100px' }}
                                            />
                                            <button className="btn btn-success btn-sm position-absolute bottom-0 end-0 m-1 shadow">
                                                <ShoppingCart size={16} />
                                            </button>
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 text-light">SSD Gamer 1TB</h6>
                                            <p className="fw-semibold mb-2 text-white">COP $599.000</p>
                                            <span className="badge bg-warning text-dark">Pocas unidades</span>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-1">
                                        <button className="btn btn-sm btn-outline-light"> <Edit size={14} /> Editar</button>
                                        <button className="btn btn-sm btn-outline-danger"> <Trash2 size={14} /> Eliminar</button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="col-12 col-lg-4">

                    <div className="panel-header text-white fw-bold px-4 py-3 rounded-top-3 fs-5" style={{ background: 'linear-gradient(45deg, #6f42c1, #e83e8c)' }}>
                        Agregar nuevo producto
                    </div>

                    <form className="bg-dark border border-secondary border-top-0 rounded-bottom-3 p-4 text-white">

                        <div className="mb-3">
                            <label className="form-label fw-semibold text-light">Nombre del producto:</label>
                            <input type="text" className="form-control bg-dark text-white border-secondary" />
                        </div>

                        <div className="row g-2 mb-3">
                            <div className="col-7">
                                <label className="form-label fw-semibold text-light">Precio (COP)</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-dark text-white border-secondary">$</span>
                                    <input type="number" className="form-control bg-dark text-white border-secondary" min="0" />
                                </div>
                            </div>
                            <div className="col-5">
                                <label className="form-label fw-semibold text-light">Stock</label>
                                <input type="number" className="form-control bg-dark text-white border-secondary" value="1" min="0" />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold text-light">Categoria:</label>
                            <select className="form-select bg-dark text-white border-secondary">
                                <option value="" className="bg-dark">Selecciona una categoria</option>
                                <option className="bg-dark">Audio</option>
                                <option className="bg-dark">Computación</option>
                                <option className="bg-dark">Fotografia</option>
                                <option className="bg-dark">Wearables</option>
                                <option className="bg-dark">Almacenamiento</option>
                                <option className="bg-dark">Accesorios</option>
                                <option className="bg-dark">otros</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-semibold text-light">URL de imagen:</label>
                            <input type="url" className="form-control bg-dark text-white border-secondary" />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold text-light">Descripción:</label>
                            <textarea className="form-control bg-dark text-white border-secondary" rows="3"></textarea>
                        </div>

                        <div className="d-flex gap-2">
                            <button className="btn btn-success flex-grow-1 fw-semibold">
                                Agregar al catálogo
                            </button>
                            <button className="btn btn-secondary fw-semibold">
                                Limpiar
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </main>
    )
}