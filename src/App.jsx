import React from "react";
import Navbar from "./Component/Navbar";
import Home from "./Component/Home";
import About from "./Component/About";
import Protfolio from "./Component/Protfolio";
import Experiance from "./Component/Experiance";
import Footer from "./Component/Footer";
// import Contect from './Component/Contect'
import Contect from "./Component/Contect";

import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Protfolio />
      <Experiance />
       <Contect />
      <Footer />
      <Toaster />
    </>
  );
}

export default App;
