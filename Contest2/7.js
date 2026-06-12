const users= [
  {
    name:"Aman",
    posts: [
      { title:"JS", likes:30 },
      { title:"React", likes:50 }
    ]
  },
  {
    name:"Riya",
    posts: [
      { title:"Node", likes:80 }
    ]
  }
];

ans=users.filter((user)=>user.posts.some((post)=>post.likes>40))
ans=ans.map((user)=>user.name)
console.log(ans)
