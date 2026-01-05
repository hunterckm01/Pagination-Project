import React, { useEffect, useState } from "react";
import productsDetails from "../utils";
import ProductGrid from "./ViewComponent/ProductGrid";
import ProductTable from "./ViewComponent/ProductTable";
import Pagination from "./Pagination";

const ProductHero = ({ view, products, cardForm, setCardForm, productSelected, setSelectedProduct, setEditIndex, isSearched, searchItem, searchResult}) => {
  const [currPage, setCurrPage] = useState(1);
  const productPerPage = 9;
  const lastProdIndex = currPage * productPerPage;
  const firstProdIndex = lastProdIndex - productPerPage ;
  const currProducts = products.slice(firstProdIndex, lastProdIndex);

  let totalProductsLength = isSearched ? searchResult : products;
  let productToDisplay = isSearched ? searchResult : currProducts;
  // console.log(isSearched);
  const [totalProduct, setTotalProducts] = useState("");
  useEffect(()=>{
    setTotalProducts(totalProductsLength.length);
  },[productToDisplay])

  return (
    <div className="mt-10 px-5 sm:px-10 lg:px-15 gap-4 w-full ">
      {view == "view1" ? (
        <div className="w-full grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {productToDisplay.map((product, index) => {
            return (
              <ProductGrid
                key={index}
                product={product}
                setCardForm={setCardForm}
                setSelectedProduct={setSelectedProduct}
                setEditIndex={setEditIndex}
                index={index}
                view={view}
              />
            );
          })}
        </div>
      ) : (
        <table className="w-full table-fixed border-collapse  text-slate-100">
          <thead className="bg-[#1E293B]">
            <tr className="text-center text-xs sm:text-base">
              <th className="w-[15%]">Name</th>
              <th className="w-[10%]">Price</th>
              <th className="w-[15%]">Category</th>
              <th className="w-[10%]">Stock</th>
              <th className="w-[40%]">Description</th>
              <th className="w-[10%]">Option</th>
            </tr>
          </thead>
          <tbody className="drop-shadow-xl text-slate-950 border-collapse">
            {productToDisplay.map((product, index) => (
              <ProductTable
                key={index}
                product={product}
                setCardForm={setCardForm}
                setSelectedProduct={setSelectedProduct}
                setEditIndex={setEditIndex}
                index={index}
                view={view}
              />
            ))}
          </tbody>
        </table>
      )}

      {/* Pagination Component */}
      <Pagination totalProduct={totalProduct} setCurrPage={setCurrPage} />
    </div>
  );
};

export default ProductHero;
