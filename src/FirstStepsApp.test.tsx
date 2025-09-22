/* eslint-disable @typescript-eslint/no-unused-vars */
import { describe, test, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { FirstStepsApp } from "./FirstStepsApp";

//en este ejercicio queremos comprobar que FirstStepsApp tenga 3 componentes 'ItemCounter' renderizados
//es decir este es un ejercicio de componentes renderizados dentro de otro componentes

//1. primero usamos el mock para simular componentes 
//el mock es util cuando necesitamos hacer pruebas con componentes complejos y queremos hacerlos sencillos
const mockItemCounter = vi.fn((_props: unknown) =>{
    return <div data-testid="ItemCounter" />;
});

vi.mock('./shopping-cart/ItemCounter', ()=>({
    ItemCounter: (props: unknown) => mockItemCounter(props),
}))

describe('FirstStepsApp', () => {
    
    afterEach(()=>{
        vi.clearAllMocks();
    })

    //2. creamos el test en donde vamos a comprobar
    test('should render the correct number of ItemCounter components', ()=>{

        //3. Primero renderizamos el componente
        render(<FirstStepsApp />);

        //4. Obtenemos las simulaciones creadas con el mock en el screen 
        const itemCounter = screen.getAllByTestId('ItemCounter');
        
        //5. finalmente con el expect y el toBe comprobamos el numero de  'ItemCounter'
        expect(itemCounter.length).toBe(3)

        //6 (paso plus). como paso plus renderizamos firstStepsApp
        //con screen.debug() para mostrarlo en la consolam luego de un 'npm run test' 

        screen.debug();

    });

    test('should render components with correct props', () =>{
        render(<FirstStepsApp />)

        expect(mockItemCounter).toHaveBeenCalledTimes(3);
        expect(mockItemCounter).toHaveBeenCalledWith({name: 'Manzana', quantity: 5});
        

    })
  
})
