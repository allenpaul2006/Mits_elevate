const transactions= [
  { user:"Aman", type:"credit", amount:1000 },
  { user:"Aman", type:"debit", amount:200 },
  { user:"Riya", type:"credit", amount:500 },
  { user:"Riya", type:"debit", amount:100 }
];

balance={}
transactions.forEach((transaction)=>{
    if(balance[transaction.user])
    {
        if(transaction.type=='credit')
        {
            balance[transaction.user]+=transaction.amount
        }
        else
        {
            balance[transaction.user]-=transaction.amount
        }
    }
    else
    {
        if(transaction.type=='credit')
        {
            balance[transaction.user]=transaction.amount
        }
        else
        {
            balance[transaction.user]=-transaction.amount
        }
    }
})

console.log(balance)