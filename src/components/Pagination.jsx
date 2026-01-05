import React from 'react'

const Pagination = ({totalProduct, setCurrPage}) => {
    const totalPages = [];
    const productPerPage = 9;
    for(let i = 1; i <= Math.ceil(totalProduct/productPerPage); i++){
        totalPages.push(i);
    }
  return (
    <div className='pb-10 mt-4 gap-2 flex '>
      {
        totalPages.map((page, index) =>
        (
            <button key = {index} className='cursor-pointer px-3 py-1 border rounded-full bg-white'
            onClick={()=>setCurrPage(page)}
            > {page} </button>
        ))
      }
    </div>
  )
}

export default Pagination
