import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { IoMdCloseCircle } from "react-icons/io";
const ProductForm = ({setCardForm, setProducts, productSelected, setSelectedProduct, editIndex, setEditIndex}) => {
    // console.log(editIndex);
    console.log(productSelected);
    const {
        register,
        setValue,
        getValue,
        handleSubmit,
        formState: {errors},
        reset
    } = useForm();

    useEffect(()=>{
        if(productSelected){
            reset(productSelected);
        }
    }, [productSelected])

    const submitHandler = (data) => {
        if(productSelected){
            setProducts(prev => prev.map((product, idx) =>
                         idx == editIndex ?
                {...product, ...data} : product
            ))
            setSelectedProduct(null);
            // setEditIndex(null);
        }
        else{
            const newProduct = {
                name: data.name,
                price: data.price,
                option: data.option,
                stock: data.stock,
                description: data.description
            }
            setProducts(prev => [
                ...prev, newProduct
            ])
        }    
        setCardForm(false);
    }
    
    return (
      <div className="absolute h-screen w-screen flex items-center justify-center inset-0 backdrop-blur-[5px] z-1">
        <div className="flex flex-col gap-8 border-green-200 border-2 px-6 py-4 rounded-3xl bg-blue-400">
          <div className="flex justify-between items-center">
            <p className="text-2xl font-semibold">
              {productSelected == null ? "Add Product" : "Edit Product"}
            </p>
            <IoMdCloseCircle
              className="w-6 h-6"
              onClick={() => {
                setCardForm(false);
                setSelectedProduct(null);
                setEditIndex(null);
              }}
            />
          </div>
          <form
            className="flex flex-col gap-5"
            onSubmit={handleSubmit(submitHandler)}
          >
            <input
              className="inputField"
              type="text"
              name="name"
              id = "name"
              placeholder="Product Name"
              maxLength={20}
              {...register("name", { required: true })}
            />
            {errors.name && (
              <span className="text-xs text-green-800">
                Product Name is Required
              </span>
            )}

            <input
              className="inputField"
              type="number"
              name="price"
              id = "price"
              placeholder="Price"
              max={100000}
              required
              {...register("price", { required: true })}
            />
            {errors.price && (
              <span className=" text-xs text-green-800">
                Product Price is Required
              </span>
            )}

            <select
              className="inputField"
              type="text"
              name="category"
              id = "category"
              placeholder="Category"
              {...register("option", { required: true })}
            >
              <option className="dropDown" value="Category" selected disabled>
                Select Option
              </option>
              <option className="dropDown" value="Mobile">
                Mobile
              </option>
              <option className="dropDown" value="Laptop">
                Laptop
              </option>
              <option className="dropDown" value="Headphone">
                Headphone
              </option>
              <option className="dropDown" value="Headset">
                Headset
              </option>
            </select>
            {errors.category && (
              <span className=" text-xs text-green-600">
                Category is Required
              </span>
            )}
            <input
              className="inputField"
              type="number"
              name="stock"
              id = "stock"
              placeholder="Stock"
              {...register("stock", { required: true })}
            />
            {errors.stock && (
              <span className=" text-xs text-green-800">
                Please Provide Stock's
              </span>
            )}
            <textarea
              className="inputField"
              type="text"
              name="description"
              {...register("description")}
            />

            <div className="flex w-full items-center justify-center">
              <button
                className="bg-blue-600 px-2 py-1 rounded-full text-slate-100"
                type="submit"
              >
                {productSelected == null ? "Add Item" : "Edit Item"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
}

export default ProductForm
