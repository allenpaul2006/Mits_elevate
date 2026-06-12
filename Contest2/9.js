ans=[]
const fs=require("fs")
fs.readFile("user1.json","utf-8",(err,data)=>
{
    let user1=JSON.parse(data)
    fs.readFile("user2.json","utf-8",(err,data)=>
    {
        let user2=JSON.parse(data)
        for (let i=0;i<user1.length;i++)
            {
                ans.push(user1[i])
            }
        for (let i=0;i<user2.length;i++)
            {
                ans.push(user2[i])
            }
        console.log(ans)

    })
})

