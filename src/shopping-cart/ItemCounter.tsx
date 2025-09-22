import { useState } from "react";
import styles from "./ItemCounter.module.css";

interface Props{
    name: string,
    quantity?: number
}

export const ItemCounter = ({name, quantity}: Props) =>{
    
    const [counter, setCounter] = useState(quantity);

    function sumar(){
       setCounter(counter+1); 
    }

    function restar(){
        setCounter(counter-1);
    }

    return (
        <section className={styles.itemRow}>
            <span className={styles.spanStyles}>{name}</span>
            <button onClick={sumar}>+1</button>
            <span className={styles.counter}>{counter}</span>
            <button onClick={restar}>-1</button>
        </section>
    )
}