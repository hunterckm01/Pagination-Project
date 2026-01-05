import React, { useEffect, useState } from 'react'
import productsDetails from '../../utils';
import { BiEdit } from "react-icons/bi";
const ProductGrid = ({product, setCardForm, setSelectedProduct, setEditIndex, index, view}) => {
    const productName = product.name.trim(' ');
    const productDescription = product.description.trim(" ");
    const editProduct = () => {
      setSelectedProduct(product);
      setEditIndex(index);
      setCardForm(true);
    };
  return (
    <section className="w-full flex flex-col items-start bg-white px-4 py-2 rounded-sm drop-shadow-xl gap-[10px]">
      <div className="w-full flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-700">{productName}</h2>
        <BiEdit className="cursor-pointer w-8 h-8"  onClick={()=> editProduct(product)}/>
      </div>
      <p className=" text-xl text-green-600 font-semibold">₹{product.price}</p>
      <div className="flex justify-between w-full">
        <p className="px-3 py-1 bg-blue-600 rounded-3xl text-white">
          {product.option}
        </p>
        <p>{product.stock} Stocks</p>
      </div>
      <p className='break-all'>
        {productDescription.length > 0
          ? productDescription
          : "Description Unavailable"}
      </p>
    </section>
  );
}

export default ProductGrid;