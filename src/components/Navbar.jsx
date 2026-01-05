import React, { useEffect, useState } from 'react'
import ProductForm from './ProductForm';

const Navbar = ({view, setView, setProducts, cardForm, setCardForm, productSelected, setSelectedProduct, editIndex, setEditIndex, products, isSearched, setSearched, setSearchItem, searchItem, searchResult, setSearchResult}) => {

  // const [searchResult, setSearchResult] = useState("");
  
  useEffect(()=>{
    console.log(searchItem)
    if(searchItem.length){
      setSearched(true); 
    }
    else{
      setSearched(false);
    } 

    const timer = setTimeout(()=>{
      const filteredProducts = products.filter(product => product.name.toLowerCase().includes(searchItem.toLowerCase()));
      setSearchResult(filteredProducts);
      // console.log(searchResult);
    },500)
    console.log(isSearched);
    return () => clearTimeout(timer);
  },[searchItem])
  
  return (
    <nav className="w-full flex justify-center gap-5 py-4 border-2">
      <div
        className="px-2 font-semibold bg-blue-300 rounded-md cursor-pointer hover:bg-blue-500 hover:text-slate-200 transition-all duration-200 text-base sm:text-lg"
        onClick={() => setCardForm(true)}
      >
        Add Product
      </div>
      <div className="flex cursor-pointer bg-blue-400 px-1 py-1 rounded-3xl">
        <p
          className={`px-2 sm:px-3 ${
            view == "view1"
              ? "text-slate-100 bg-blue-700 rounded-2xl transition-all duration-200 "
              : ""
          }`}
          onClick={() => setView("view1")}
        >
          List
        </p>
        <p
          className={`px-2 sm:px-3 ${
            view == "view2"
              ? "text-red-700  bg-green-800 rounded-2xl transition-all duration-200"
              : ""
          }`}
          onClick={() => setView("view2")}
        >
          Card
        </p>
      </div>
      <div className="flex items-center">
        <input
          className="bg-slate-800 text-slate-100 rounded-full flex items-center px-2 sm:px-3 w-[100px] py-1"
          placeholder=" Search"
          type="text"
          name="search"
          maxLength={20}
          onChange={(e) => setSearchItem(e.target.value)}
        />
      </div>
      {cardForm && (
        <ProductForm
          setCardForm={setCardForm}
          setProducts={setProducts}
          productSelected={productSelected}
          setSelectedProduct={setSelectedProduct}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
        />
      )}
    </nav>
  );
}

export default Navbar
