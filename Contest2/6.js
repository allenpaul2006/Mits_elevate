const orders= [
"Laptop",
"Mouse",
"Laptop",
"Keyboard",
"Laptop",
"Mouse"
];

let ordercount={}
orders.forEach((order)=>
{
    if(ordercount[order])
    {
        ordercount[order]++
    }
    else
    {
        ordercount[order]=1
    }
})

let maxproduct=""
let maxcount=0
for(let product in ordercount)
{
    if(ordercount[product]>maxcount)
    {
        maxproduct=product
        maxcount=ordercount[product]
    }
}

ans={
product:maxproduct,
count:maxcount
}
console.log(ans)