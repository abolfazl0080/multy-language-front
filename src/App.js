import './App.css';
import languages from './components/language';
import Home from './components/home';
import Detail from './components/detail';
import axios from './api/axios';
import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    const [products, setProduct] = useState([]);
    const [banners, setBanners] = useState([]);
    const [language, setLanguage] = useState('en');

  useEffect(()=>{
          axios.get("/api/").then(
              (response)=>{
                  setProduct(response.data)
              }
          ).catch(
              (e)=>{
                  console.log(e)
              }
          )
          axios.get("/api/banner").then(
              (response)=>{
                  setBanners(response.data)
              }
          ).catch(
              (e)=>{
                  console.log(e)
              }
          )
      }, [])
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home products={products} language={language} setLanguage={setLanguage} languages={languages} banners={banners}/>} />
          <Route path='/:id' element={<Detail products={products} language={language} setLanguage={setLanguage} languages={languages}/>} />
          
          {/* <Detail /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
