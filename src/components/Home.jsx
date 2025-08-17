import React, { createContext, useContext, useEffect, useState } from 'react'
import Nav from './Nav'
import { Link, useLocation } from 'react-router-dom'
import { ProductContext } from '../utils/Context'
import Loading from './Loading'
import  Axios  from '../utils/Axios'

function Home() {
const [product] = useContext(ProductContext);

const {search} = useLocation();
const category = decodeURIComponent(search.split("=")[1]);

const [filterData, setFilterData] = useState(null);

const getByCategory = async () => {
try {
    const {data} = await Axios.get(`/products/category/${category}`)
    console.log(data);
setFilterData(data);
} catch (error) {
    console.log(error)
}
}

useEffect(()=>{
    if(!filterData || category == "undefined") setFilterData(product);
    if(category != "undefined"){
    // getByCategory();
    setFilterData((product.filter((p)=> p.category == category)))
}
}, [category, product]);

    return product? (
        <>
        <Nav/>
        <div className=' w-[85%] p-10 pt-[5%] flex flex-wrap overflow-x-hidden overflow-y-auto'>

{filterData && filterData.map((p) => (
<div key={p.id} className='mr-3 mb-3 card p-3 border shadow rounded w-[18%] h-[30vh] flex-col flex justify-center items-center'>
<Link to={`/details/${p.id}`} className='hover:scale-110 mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center'
style={{
backgroundImage: `url(${p.image})`,
}}
></Link>
<h1 className='hover:text-blue-300'>{p.title}</h1>
</div>
))}

</div>
</>
    ):(
        <Loading/>
    )

    
}

export default Home