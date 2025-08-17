import React, { useContext, useEffect, useState } from 'react'
import { ProductContext } from '../utils/Context';
import { nanoid } from 'nanoid';
import { useNavigate, useParams } from 'react-router-dom';

function Edit() {

const[products, setProducts] = useContext(ProductContext);
const navigate = useNavigate();
const {id} = useParams()

const[image, setImage] = useState("");
const[title, setTitle] = useState("");
const[category, setCategory] = useState("");
const[price, setPrice] = useState("");
const[description, setDescription] = useState("");

const [product, setProduct] = useState({
image:"",
title : "",
category: "",
price: "",
description: ""
})


const changeHandler = (e) => {
    setProduct({...product, [e.target.name] : e.target.value})
}


useEffect(() => {
    setProduct(products.filter((p) => p.id == id)[0])
},[id])

const handleSubmit = (event) => {
event.preventDefault()

if(
    product.title.trim().length < 5 ||
    product.image.trim().length < 5 ||
    product.category.trim().length< 5 ||
    product.price.toString().trim().length < 1 ||
    product.description.trim().length < 5
) {
alert("Each and every input must have atleast 4 characters")
return;
}

const pi = products.findIndex((p) => p.id == id);
console.log(product,pi)

const copyData = [...products]
copyData[pi] = {...products[pi],...product};

setProducts(copyData)
localStorage.setItem("products", JSON.stringify(copyData))
navigate(-1);
}

    return (
        <form className='flex flex-col w-screen h-screen  items-center p-[5%]' onSubmit={ (e) => handleSubmit(e)}>
        <h1 className='text-3xl w-1/2 mb-5'>Edit Product</h1>

<input 
name='image'
onChange={changeHandler} 
value={product && product.image}
type="url" placeholder='image link' className='bg-zinc-100 w-1/2 p-3  rounded-md mb-3' />
<input
name='title'
onChange={changeHandler} 
value={product && product.title}
type="text" placeholder='title' className='bg-zinc-100 w-1/2 p-3  rounded-md mb-3' />
<div className='flex justify-between w-1/2'>
<input 
name='category'
onChange={changeHandler} 
value={product && product.category}
type="text" placeholder='category' className='bg-zinc-100 w-[48%]  p-3 rounded-md mb-3' />
<input 
name='price'
onChange={changeHandler} 
value={product && product.price}
type="number" placeholder='price' className='bg-zinc-100 w-[48%] p-3 rounded-md mb-3' />
</div>
<textarea 
name='description'
onChange={changeHandler} 
value={product && product.description}
type = "text" className='bg-zinc-100 w-1/2 p-3 h-1/3 text-justify rounded-md mb-5' placeholder='enter products description..' >
</textarea>

    <button type='submit' className='bg-red-500 text-white px-6 py-2 rounded-full mt-2'> Submit </button>

</form>



)
}

export default Edit