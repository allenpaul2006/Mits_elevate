const students= [
  { name:"A", branch:"CSE" },
  { name:"B", branch:"ECE" },
  { name:"C", branch:"CSE" },
  { name:"D", branch:"ME" }
];

let cse=students.filter((student)=>student.branch=="CSE").map((student)=>student.name)
let ece=students.filter((student)=>student.branch=="ECE").map((student)=>student.name)
let me=students.filter((student)=>student.branch=="ME").map((student)=>student.name)

ans={}

ans["cse"]=cse
ans["ece"]=ece
ans["me"]=me
console.log(ans)