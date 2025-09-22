import {describe, test, expect} from 'vitest'
import { MyAwesomeApp } from "./MyAwesomeApp.tsx";
import { render, screen  } from "@testing-library/react";

describe('pruebas en AwesomeApp', ()=>{
    test('probar la APP ', ()=>{
        //const {container} = render(<MyAwesomeApp />);
        //const h1 = container.querySelector('h1');
        //expect(h1?.innerHTML).toContain('Luis');
        
        render(<MyAwesomeApp />)
        
        screen.debug();

        
    });
    test('probar snapShoot', ()=>{
        const {container} = render(<MyAwesomeApp />);

        expect(container).toMatchSnapshot();

    })
})