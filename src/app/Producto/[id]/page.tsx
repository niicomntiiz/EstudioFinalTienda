"use client"

import { ProductosT } from "@/app/Types/ProductoT"
import api from "@/api/api"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

const Producto = () => {
    const {id} = useParams();

    const [producto, setProducto] = useState<ProductosT>();
    const [loading, setLoading] = useState(true);

    const fetchProducto = () => {
        try{
            api.get(`/products/${id}`).then((e)=>{
                setProducto(e.data);
            }).finally(()=>{
                setLoading(false);
            })
        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchProducto();
    }, [])

    if(loading){
        return <h1>Loading...</h1>
    }

    if(!producto){
        return <h1>No existe el producto</h1>
    }

    return(
        <div>
            <img src={producto.image}/>
            <h1>{producto.title}</h1>
            <h1>{producto.price}</h1>

            <p>{producto.description}</p>

            <p>{producto.rating.rate}</p>
            <p>{producto.rating.count}</p>
        </div>
    )
}

export default Producto;