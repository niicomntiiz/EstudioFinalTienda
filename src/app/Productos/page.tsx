"use client"

import { ProductosT } from "../Types/ProductoT"
import Link from "next/link"
import api from "@/api/api"
import Productillos from "../Components/Productillos/index."
import { useEffect, useState } from "react"

const Productos = () => {
    const [resultProductos, setResultProductos] = useState<ProductosT[]>()
    const [loading, setLoading] = useState(true);
    const [busqueda, setBusqueda] = useState("");

    const fetchProductos = () => {
        try{
            api.get(`/products`).then((e)=>{
                setResultProductos(e.data);
            }).finally(()=>{
                setLoading(false);
            })
        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchProductos();
    }, [])

    const productosFiltrados = resultProductos?.filter((e)=>{
        return e.title.toLowerCase().includes(busqueda.toLowerCase());
    })

    return(
        <div>
            <input
            type="text"
            placeholder="Busca un producto"
            value={busqueda}
            onChange={(e)=>{setBusqueda(e.target.value)}}/>


            {loading ? (
                <h1>Loading...</h1>
            ) : (
                productosFiltrados?.map((e)=>(
                    <Link key={e.id} href={`Producto/${e.id}`}>
                        <Productillos producto={e}/>
                    </Link>
                ))
            )}
        </div>
    )
}

export default Productos;