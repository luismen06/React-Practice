import type { CSSProperties } from "react";
import { ItemCounter } from "./shopping-cart/itemCounter";

interface Item {
    nameProduct: string;
    quantity: number;
}

const itemsList: Item[] = [
    {nameProduct: "Nintendo Switch", quantity: 2},
    {nameProduct: "Xbox Series X", quantity: 1},
    {nameProduct: "PlayStation 5", quantity: 1},
]




export function FirstStepsApp(){
    return (
        <>
            <h1>Carrito de Compras</h1>
            
            <ItemCounter name="Manzana" quantity={5}/>  
            <ItemCounter name = "Pera" quantity={4}/> 
            <ItemCounter name= "Aguacate" quantity={1}/>
           
                   
        </>
    )
}