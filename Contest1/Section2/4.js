const roles={ admin:["read","write"], user:["read"], staff: ["write"]}
const checkRole="admin"
const action="write"
if( roles[checkRole].includes(action))
{
    console.log("true")
}
else{
    console.log("false")
}