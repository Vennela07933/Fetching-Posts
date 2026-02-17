import React, { useEffect, useState } from 'react'
import axios from "axios";

const Comp = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts")
      .then(res => setPosts(res.data))   // ✅ store only the data array
      .catch(err => console.error(err)); // good practice to handle errors
  }, []);

  useEffect(() => {
    console.log(posts); // logs the posts whenever state updates
  }, [posts]);

  return (
    <>
      <h2>Posts</h2>
      <ul>
        {posts.map(u => (
          <li key={u.id}>{u.title}</li>   // ✅ add key for React list rendering
        ))}
      </ul>
    </>
  )
}

export default Comp;
