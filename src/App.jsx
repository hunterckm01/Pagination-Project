import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import ProductGrid from './components/ViewComponent/ProductGrid'
import ProductHero from './components/ProductHero'
import productsDetails from './utils'

function App() {
const [view, setView] = useState('view1');
const [products, setProducts] = useState([]);
const [cardForm, setCardForm] = useState(false);
const [editIndex, setEditIndex] = useState(null);
const [productSelected, setSelectedProduct] = useState(null);
const [isSearched, setSearched] = useState(false);
const [searchItem, setSearchItem] = useState("");
const [searchResult, setSearchResult] = useState("");
useEffect(()=>{
  setProducts(productsDetails);
},[])

  return (
    <>
      <section className="relative h-full min-h-screen w-full bg-[#F1F5F9]">
        <Navbar
          view={view}
          setView={setView}
          setProducts={setProducts}
          cardForm={cardForm}
          setCardForm={setCardForm}
          productSelected={productSelected}
          setSelectedProduct={setSelectedProduct}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
          products={products}
          setSearched={setSearched}
          isSearch={isSearched}
          setSearchItem={setSearchItem}
          searchItem={searchItem}
          searchResult={searchResult}
          setSearchResult={setSearchResult}
        />
        <ProductHero
          view={view}
          products={products}
          cardForm={cardForm}
          setCardForm={setCardForm}
          productSelected={productSelected}
          setSelectedProduct={setSelectedProduct}
          setEditIndex={setEditIndex}
          isSearched={isSearched}
          searchItem={searchItem}
          searchResult={searchResult}
        />
      </section>
    </>
  );
}

export default App
