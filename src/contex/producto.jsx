import { createContext, useContext, useState } from "react";

const ProductosContex=createContext() //crear el contexto

//crear el provider
import React from 'react'

export default function ProductosProvider({children}) {
    const [tema, setTema] = useState("dark")
  return (
    <ProductosContex.Provider value={{tema, setTema}}>
        {children}
    </ProductosContex.Provider>
  )
}
// crear mi hook

export function useProductos(){
    return useContext(ProductosContex)
}