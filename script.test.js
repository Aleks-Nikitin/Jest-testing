import { execPath } from "process";
import {capitChar,reverseStr} from "./script.js";

test("Capitalize first letter",()=>{
    expect(capitChar("bobInc")).toMatch("BobInc");
    expect(capitChar("long")).toMatch("Long");
})
test("Reverse string",()=>{
    expect(reverseStr("bobInc")).toMatch("cnIbob");
})
