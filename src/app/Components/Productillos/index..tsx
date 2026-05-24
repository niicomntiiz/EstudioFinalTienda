import { ProductosT } from "@/app/Types/ProductoT";

const Productillos = ({producto} : {producto : ProductosT}) => {
    return(
        <div>
            <img src={producto.image}/>
            <h1>{producto.title}</h1>
            <h1>{producto.price}</h1>
        </div>
    )
}

export default Productillos;