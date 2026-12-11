import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer, FloatingWhatsApp } from './components/Layout';
import Home from './pages/Home'; import Shop from './pages/Shop'; import About from './pages/About'; import Contact from './pages/Contact';
export default function App(){return <BrowserRouter><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes><Footer/><FloatingWhatsApp/></BrowserRouter>}
