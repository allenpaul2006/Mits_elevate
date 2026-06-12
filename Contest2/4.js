

const students = [
  { name: "A", branch: "CSE" },
  { name: "B", branch: "ECE" },
  { name: "C", branch: "CSE" },
  { name: "D", branch: "ME" }
];

const result = {};

for (let i = 0; i < students.length; i++) 
{
    const student = students[i].name
    const branch = students[i].branch

    if(result[branch])
        result[branch].push(student);
    else
        result[branch] = [student];
}

console.log(result);