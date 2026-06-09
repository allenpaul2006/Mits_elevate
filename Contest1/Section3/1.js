const fs=require("fs")
fs.readFile("users.json","utf-8",function(err,data){
    const users=JSON.parse(data)
    let allEmails="";
    for (let i=0;i<users.length;i++)
    {
        allEmails+=users[i].email+"\n"
        
    }
    fs.writeFile("emails.txt",allEmails,function(err){
    })
})
        