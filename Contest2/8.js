//note that if their is an additional empty lin no need to add 1 to w and l

const fs=require("fs")
l=0
w=0
c=0
fs.readFile("a.txt","utf-8",(err,data)=>
{
    
    for(let i=0;i<data.length;i++)
    {
        if(data.length!=0)
        {   
            if(data[i]=="\n" )
            {
                l++
                w++
            }
            else if(data[i]==" ")
            {
                w++
                c++
            }
            else
            {
                c++
            }
            

        }

        
    

    }
    ans=
    {
        lines:l+1,
        words:w+1,
        characters:c
    }
    console.log(ans)
})


