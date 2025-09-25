import { execPath } from "process";
import {capitChar} from "./script.js";

test("Capitalize first letter",()=>{
    expect(capitChar("bobInc")).toMatch("BobInc");
})