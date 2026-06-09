let inp={ a: 0, b: null, c: "hello", d: undefined, e: 5 }
for(let key in inp)
{
    if(!inp[key]){
        delete inp[key]
    }
}
console.log(inp)