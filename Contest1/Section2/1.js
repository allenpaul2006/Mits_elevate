const input=[
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
]
let s1=0
let s2=0
for(let i=0;i<input.length;i++)
{
    if(input[i].user=="A")
    {
        s1+=input[i].amount
    }
    else if(input[i].user=="B")
    {
        s2+=input[i].amount
    }
    

}
op={
    A:s1,
    B:s2
}
console.log(op)