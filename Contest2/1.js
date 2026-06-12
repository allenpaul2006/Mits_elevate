const students=[
    {name:"aman",marks:98},
    {name:"riya",marks:91},
    {name:"kabir",marks:70}
]


let ansarray=students.map((student)=>
{
    let grade
    if(student.marks>=90)
    {
        grade='A'
    }
    else if(student.marks>=70)
    {
        grade='B'
    }
    else{
        grade='C'
    }
    return{"name":student.name,"grade":grade}

})
console.log(ansarray)
