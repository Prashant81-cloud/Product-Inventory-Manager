import axios from 'axios';
import Axios from './Axios'
import { createContext, useEffect, useState } from 'react'

export const ProductContext = createContext();



function Context(props) {

const [products, setProducts] = useState([]);


useEffect(()=> {
    const localData = JSON.parse(localStorage.getItem("products"));
    if(localData && localData.length > 0){
        setProducts(localData);
    }else{
        getProducts();
    }
},[])


useEffect(() => {
    if(products.length > 0){
        localStorage.setItem("products",
            JSON.stringify(products)
        )
    }
},[products]);

const getProducts = async () => {
    try {
        const {data} = await Axios.get('/products')
        setProducts(data);
    } catch (error) {
        console.log(error)
    }
}

    return (
        <ProductContext.Provider value={[products, setProducts]}>
{props.children}
        </ProductContext.Provider>
    )
}

export default Context;