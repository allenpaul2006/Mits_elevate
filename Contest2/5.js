const users= [
  {
    name:"Aman",
    orders: ["Laptop","Mouse"]
  },
  {
    name:"Riya",
    orders: ["Keyboard"]
  }
];

ans=[]
users.forEach((user)=>{
    user.orders.forEach((order)=>{
        ans.push(order)
    })

})
console.log(ans)