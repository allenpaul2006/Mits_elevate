let input=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]]
let output=[]
for (let i=0;i<input.length;i++)
{
    let s1=0
    for(let j=0;j<input[i].length;j++)
    {
        s1+=input[i][j]
    }
    if(s1<0)
    {
        output.push(0)

    }
    else
    {
        output.push(s1)
    }
}
console.log(output)