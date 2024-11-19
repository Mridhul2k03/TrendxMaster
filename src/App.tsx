import { Route, Routes } from "react-router-dom"
import { Suspense, lazy, useEffect } from "react"
import AOS from "aos";
import "aos/dist/aos.css";




const Landing = lazy(() => import("./Pages/Landing"))
const Header = lazy(() => import("./components/Header"))
const Footer = lazy(() => import("./components/Footer"))
const LoadingSpinner = lazy(() => import("./components/LoadingSpinner"))
const Products = lazy(() => import("./Pages/Products"))
const SingleProduct = lazy(() => import("./Pages/SingleProduct"))
const Terms = lazy(() => import("./Pages/Terms"))
const Privacy = lazy(() => import("./Pages/Privacy"))
const Refund = lazy(() => import("./Pages/Refund"))
const Whatsapp = lazy(() => import("./components/Whatsapp"))
function App() {


  useEffect(() => {

    AOS.init();

  }, []);


  return (


    <>


      <Suspense fallback={<div></div>}>

        <Header />

      </Suspense>

      


      <Suspense fallback={<div><LoadingSpinner /></div>}>

        <Routes>

          <Route path="/" element={<Landing />} />

          <Route path="/products" element={<Products />} />

          <Route path="/single" element={<SingleProduct />} />

          <Route path="/termsandconditions" element={<Terms />} />

          <Route path="/privacypolicy" element={<Privacy />} />

          <Route path="/refundpolicy" element={<Refund />} />

        </Routes>

      </Suspense>

      <Suspense>

        <Whatsapp />

      </Suspense>
 
 

      <Suspense fallback={<div></div>}>

        <Footer />

      </Suspense>


    </>




  )
}

export default App
