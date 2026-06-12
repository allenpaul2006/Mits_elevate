const users= [
  { id:1, email:"a@test.com" },
  { id:2, email:"b@test.com" },
  { id:3, email:"a@test.com" },
  { id:4, email:"c@test.com" }
];


let counter={}
users.forEach((user)=>
{
    if(counter[user.email])
    {
        counter[user.email]+=1
    }
    else
    {
        counter[user.email]=1
    }
})

ans=[]
for(let user of users)//it give index so we have to use 'of' instead of 'in'
{
    if(counter[user.email]>1)
    {
        ans.push(user)
    }

}
console.log(ans)

/*
let counter={}
users.forEach((user)=>{
    if(counter[user.email])
    {
        counter[user.email]++
    }
    else{
        counter[user.email]=1
    }
})

let ansarray=users.filter((user)=>
{
    return counter[user.email]>1
})

console.log(ansarray)
*/