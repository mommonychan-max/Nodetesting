import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from './Layout';
import Home from './Home';
import About from './About';
import Service from './Service';
import Product from './Product';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout wrapper */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="service" element={<Service />} />
          <Route path="product" element={<Product />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;