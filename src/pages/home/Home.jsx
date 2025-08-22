import { useState, useEffect } from "react";
import PostCard from "../../components/postcard/PostCard";
import Loader from "../../components/loader/Loader";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND}/posts`);
        const result = await response.json();
        // console.log(result);
        setPosts(result);
      } catch (e) {
        console.error(e);
        setError(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading === true) {
    return <Loader></Loader>
  }

  if (error) {
    return (
      <h1>Error</h1>
    )
  }

  return (
    <>
      {posts && posts.map((post) => {
        return (
          <PostCard
            key={post.id}
            id={post.id}
            title={post.title}
            date={new Date(post.createdAt).toLocaleDateString()}
            tags={post.tags}
            likes={post.likes}
            comments={post.comments}
          ></PostCard>
        );
      })}
    </>
  );
}
