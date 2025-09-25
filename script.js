export function capitChar(string){
    return string.at(0).toUpperCase() + string.substring(1);
}
export function reverseStr(string){
    return string.split(" ").reverse().join(" ");
}