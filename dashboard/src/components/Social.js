// Social.js
import { useEffect, useState } from "react";

export default function Social() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div>
      <h3>Posts</h3>
      {posts.map(p => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}