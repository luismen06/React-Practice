import { describe, test, expect } from 'vitest';
import { add, sub } from './math.helper.ts';

describe("pruebas sobre add", ()=>{
    test('should add two numbers', () => {
        // ! 1. Arrange
        const a = 1;
        const b = 2;
    
        // ! 2. Act
        const result = add(a, b);

        // ! 3. Assert 
        expect(result).toBe(a+b)
    });
})

describe("pruebas sobre sub", ()=>{
    test("should substract two numbers", () =>{
        const a = 2;
        const b = 1;

        const result = sub(a, b);

        expect(result).toBe(a-b);
})
})