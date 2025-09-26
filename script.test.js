import { execPath } from "process";
import {capitChar,reverseStr,Calculator,ceaserCipher,analyzeArr} from "./script.js";

test("Capitalize first letter",()=>{
    expect(capitChar("bobInc")).toMatch("BobInc");
    expect(capitChar("long")).toMatch("Long");
})
test("Reverse string",()=>{
    expect(reverseStr("bobInc")).toMatch("cnIbob");
})
test("Add/multiply/divide/subtract",()=>{
    expect((new Calculator).add(5,5)).toBe(10);
    expect((new Calculator).divide(5,5)).toBe(1);
    expect((new Calculator).subtract(5,5)).toBe(0);
    expect((new Calculator).multiply(5,5)).toBe(25);
})
test("Ceaser cipher",()=>{
    expect(ceaserCipher("HeLLo",3)).toMatch("KhOOr");
    expect(ceaserCipher("xyz",3)).toMatch("abc");
    expect(ceaserCipher("Hello, World!",3)).toMatch("Khoor, Zruog!");
})
test("analyze array",()=>{
    expect(analyzeArr([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
})