import React, { useState } from "react";
import axios from "axios";

export default function DataPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching data", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Post Titles</h2>

      <button onClick={fetchPosts} disabled={loading}>
        {loading ? "Loading..." : "Load Posts"}
      </button>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
