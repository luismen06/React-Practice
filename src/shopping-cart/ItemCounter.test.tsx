import { describe, test, expect } from "vitest";
import { ItemCounter } from "./itemCounter";
import { render, screen, fireEvent } from "@testing-library/react";


describe("ItemCounter", ()=>{
    test('should render with defaults values', ()=>{
        //creamos las valores en props en variables para que si decidimos cambiar las props, se 
        // cambie en todo el codigo incluso en las pruebas
        const name = 'Manzana';
        const quantity = 10;

        render(<ItemCounter name={name} quantity={quantity}/>)

        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(quantity)).not.toBeNull();
    });

    test("should increase when press buttonAdd", ()=>{

        render(<ItemCounter name={"Manzana"} quantity={1}/>)

        const [sumar] = screen.getAllByRole('button');

        fireEvent.click(sumar);

        expect(screen.getByText('2')).toBeDefined();

    });

    test("should decrease when press buttonRest", ()=>{
        render(<ItemCounter name={"Manzana"} quantity={2}/>)

        const [,restar] = screen.getAllByRole('button');

        fireEvent.click(restar);

        expect(screen.getByText('1')).toBeDefined();
    })
})