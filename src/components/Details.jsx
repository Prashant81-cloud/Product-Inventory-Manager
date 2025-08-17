import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import  Axios  from '../utils/Axios'
import Loading from './Loading'
import { useContext } from 'react'
import { ProductContext } from '../utils/Context'

function Details() {

const[products, setProducts] = useContext(ProductContext);
const[product, setProduct] = useState(null)
const {id} = useParams()
console.log(id);
const navigate = useNavigate();

const deleteHandler = (id) => {
const filteredProducts = products.filter((p) => p.id !== id);
setProducts(filteredProducts);
localStorage.setItem("products", JSON.stringify(filteredProducts));
navigate("/");
}

// const getSingleProducts = async() => {
//     try {
//     const {data} = await Axios.get(`/products/${id}`)
//     console.log(data)
//     setProduct(data);
//     } catch (error) {
//         console.log(error)
//     }
// }

useEffect(()=> {
if(!product){
setProduct(products.filter((p)=> p.id == id)[0])
}
},[]);


return product ? (
    <div className='w-[70%] flex h-full m-auto p-[10%]'>
        <img className='object-contain h-[70%] w-[50%]'
        src={product.image} alt="" />
    
    <div className='content w-[75%] mt-10 ml-10'>
<h1 className='text-4xl'>
{product.title}
</h1>
<h3 className='text-zinc-400 my-5 capitalize'>{product.category}</h3>
<h2 className='text-red-500 mb-3'>{`$ ${product.price}`}</h2>
<p className='mb-[5%]'>{product.description}</p>
<Link to={`/edit/${product.id}`} className='mr-5 py-2 px-5 border rounded border-blue-200 text-blue-300 hover:text-white  hover:bg-blue-300'>Edit</Link>
<button onClick={()=>deleteHandler(id)} className='mr-5 py-2 px-5 border rounded border-red-200 text-red-300 hover:text-white hover:bg-red-200'>Delete</button>
    </div>
    </div>
)
    : <Loading/>

}

export default Details