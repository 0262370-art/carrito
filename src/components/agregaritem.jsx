import React from 'react'
import { useState } from 'react';

export default function Agregaritem({ setProductos, productos }) {
    const [visible, setVisible] = useState(false);

    // usar nombres distintos para el estado local y la prop para evitar colisiones
    const [productito, setProductito] = useState({ nombre: "", cantidad: 1, id: Date.now(), descripcion: "", src: null });

    const guardarImagen=(e)=>{
        const file= e.target.files[0];
        if (file) {
            setProductito({ ...productito, src: URL.createObjectURL(file) })
        }
    }

    const agregarProducto=(e)=>{
        e.preventDefault();
        // construir nuevo producto (asegurar tipo correcto para cantidad e id único)
        const nuevo = { ...productito, cantidad: Number(productito.cantidad), id: Date.now() };
        // llamar al setter que viene del padre para agregar el producto al array global
        setProductos([...productos, nuevo]);
        // resetear el formulario (setter local)
        setProductito({ nombre: "", cantidad: 1, id: Date.now(), descripcion: "", src: null })
        
    }
    return (
        <div className="flex justify-center">
            <div className="relative flex flex-col shadow-md shadow-gray-30 border border-gray-300 w-6/12 bg-white rounded ">
                <div className="flex justify-center mb-2">
                    <p >Agregar Item</p>
                </div>
                <div className="absolute right-4">
                    <button onClick={() => setVisible(!visible)} className="cursor-pointer hover:scale-125 transition-transform">
                        {visible ? "⬆️" : "⬇️"}
                    </button>
                </div>

                {/* Input centrado debajo del texto */}
                {visible && (
                    <div className=" flex flex-wrap justify-center">
                        <form onSubmit={agregarProducto}>
                            <label htmlFor='nombre' className=' block mb-1'>Nombre: </label>
                            <input
                                type="text"
                                placeholder="Nombre"
                                id="nombre"
                                required
                                className="border border-gray-300 my-2 px-4 py-1 w-120 block rounded"
                                value={productito.nombre}
                                onChange={(e) => setProductito({ ...productito, nombre: e.target.value })}
                            />
                            <label htmlFor='cantidad' className=' block mb-1'>Cantidad: </label>
                            <input
                                type="number"
                                min={1}
                                placeholder="Cantidad"
                                id="cantidad"
                                required
                                className="border border-gray-300 my-2 px-4 py-1 w-120 block rounded"
                                value={productito.cantidad}
                                onChange={(e) => setProductito({ ...productito, cantidad: e.target.value })}
                            />
                            <label htmlFor='descripcion' className=' block mb-1'>Descripc: </label>
                            <input
                                type="text"

                                placeholder="Descripcion"
                                id="descripcion"
                                required
                                className="border border-gray-300 my-2 px-4 py-1 w-120 block rounded"
                                value={productito.descripcion}
                                onChange={(e) => setProductito({ ...productito, descripcion: e.target.value })}
                            />
                            <label htmlFor='Imagem' className=' block mb-1'>Imagen: </label>
                            <input
                                type="file"
                                accept='image/*'
                                placeholder="Imagem"
                                id="image"
                                required
                                className="border border-gray-300 px-3 py-1 w-120 block rounded"
                               
                                onChange={guardarImagen}
                            />
                            <button className=' bg-blue-600 text-white my-2 px-6 py-2 rounded shadow-md shadow-gray-600 hover:bg-blue-900 active:scale-95 transition-all duration-150 hover:scale-110 w-120 h-15 active:bg-green-600 '>Agregar Equipo</button>

                        </form>

                    </div>
                )}
            </div>
        </div>
    )
}
