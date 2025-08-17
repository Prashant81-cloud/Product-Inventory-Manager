import React, { useContext, useState } from 'react'
import { ProductContext } from '../utils/Context';
import { nanoid } from 'nanoid';
import { useNavigate } from 'react-router-dom';

function Create() {

const[products, setProducts] = useContext(ProductContext);
const navigate = useNavigate();

const[image, setImage] = useState("");
const[title, setTitle] = useState("");
const[category, setCategory] = useState("");
const[price, setPrice] = useState("");
const[description, setDescription] = useState("");

const handleSubmit = (event) => {
event.preventDefault()

if(
    title.trim().length < 5 ||
    image.trim().length < 5 ||
    category.trim().length< 5 ||
    price.trim().length < 1 ||
    description.trim().length < 5
) {
alert("Each and every input must have atleast 4 characters")
}


const product = {
    id : nanoid(),
    title,
description,
price,
category,
image,

};
setProducts([...products, product]);

navigate("/");

}

    return (
        <form className='flex flex-col w-screen h-screen  items-center p-[5%]' onSubmit={ (e) => handleSubmit(e)}>
        <h1 className='text-3xl w-1/2 mb-5'>Add New Product</h1>

<input onChange={(e) => setImage(e.target.value)} type="url" placeholder='image link' className='bg-zinc-100 w-1/2 p-3  rounded-md mb-3' />
<input onChange={(e) => setTitle(e.target.value)} type="text" placeholder='title' className='bg-zinc-100 w-1/2 p-3  rounded-md mb-3' />
<div className='flex justify-between w-1/2'>
    <input onChange={(e) => setCategory(e.target.value)} type="text" placeholder='category' className='bg-zinc-100 w-[48%]  p-3 rounded-md mb-3' />
    <input onChange={(e) => setPrice(e.target.value)} type="number" placeholder='price' className='bg-zinc-100 w-[48%] p-3 rounded-md mb-3' />
</div>
<textarea onChange={(e) => setDescription(e.target.value)} value={description} className='bg-zinc-100 w-1/2 p-3 h-1/3 text-justify rounded-md mb-5' placeholder='enter products description..' >
</textarea>

    <button type='submit' className='bg-red-500 text-white px-6 py-2 rounded-full mt-2'> Submit </button>
</form>



)
}

export default Create