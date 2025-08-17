import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ProductContext } from '../utils/Context';
import { useContext } from 'react';
import Create from './Create';

function Nav() {

const [product] = useContext(ProductContext);


let distinct_category = 
product && product.reduce((acc, cv) => [...acc, cv.category], []);  //cv.category: Grabs the category from each product.// ...acc, cv.category: Adds that category to the accumulator array.

distinct_category = [...new Set(distinct_category)];
console.log(distinct_category)

let color = () => {
    return `rgba(${(Math.random()*255).toFixed()}, ${(Math.random()*255).toFixed()}, ${(Math.random()*255).toFixed()})`
}

    
return (
<nav className='w-[15%] h-screen  bg-zinc-100 flex flex-col items-center py-5'>
<a className='text-blue-400 border p-3 rounded' href="./Create">Add New Products</a>
<hr className='w-[80%] my-5'/>
<h1 className='text-xl w-[80%] mb-2'>Category Filter</h1>

<div className='w-[80%] text-sm capitalize'>
{distinct_category.map((item, index) => (
<Link to = {`/?category=${item}`} key={index}  className='flex items-center gap-1 ml-3'>
<span style={{backgroundColor : color()}} className='w-[10px] h-[10px]  rounded-full'></span>
{item}
</Link>
))}

    </div>
</nav>
)
}

export default Nav