import React from 'react'

const ProductTable = ({product, setCardForm, setSelectedProduct, setEditIndex, index,view}) => {
  const productName = product.name.trim(" ");
  const productDescription = product.description.trim(" ");
  const editProduct = () => {
    setSelectedProduct(product)
    setEditIndex(index);
    setCardForm(true)
  }
  return (
    <tr className="text-center bg-white text-xs sm:text-base">
      <td className="px-3 py-2 ">{productName}</td>
      <td className="px-3 py-2 ">{product.price}</td>
      <td className="px-3 py-2 ">
        {product.option}
      </td>
      <td className="px-3 py-2 ">{product.stock}</td>
      <td className="px-3 py-2  break-words whitespace-normal text-left">
        {productDescription || "No Description"}
      </td>
      <td
        className="px-3 py-2  cursor-pointer text-blue-600 font-semibold"
        onClick={editProduct}
      >
        Edit
      </td>
    </tr>
  );
}

export default ProductTable
