import Navbar from "./components/navbar"
import Catcar from "./components/catcar"
import { BrowserRouter } from "react-router"
import ProductosProvider from "./contex/producto"

function App() {

  return ( //NO CODIGO EN APP
    <>
      <BrowserRouter>
        <ProductosProvider>
          <Navbar></Navbar>
          <Catcar></Catcar>
        </ProductosProvider>
      </BrowserRouter>
    </>
  )
}

export default App
