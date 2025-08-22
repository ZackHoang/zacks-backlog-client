import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../components/loader/Loader";
import { AiFillLike } from "react-icons/ai";

export default function Post() {
  const params = useParams();
  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSinglePost = async () => {
      try {
        const response = (
          await Promise.all([
            fetch(`${import.meta.env.VITE_BACKEND}/posts/${params.id}`),
            fetch(
              `${import.meta.env.VITE_BACKEND}/posts/${params.id}/comments`
            ),
          ])
        ).map((response) => response.json());
        const [postResponse, commentResponse] = await Promise.all(response);
        console.log(postResponse);
        console.log(commentResponse);
        setPost(postResponse);
        setComments(commentResponse);
      } catch (e) {
        console.error(e);
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    fetchSinglePost();
  }, [params.id]);

  if (loading === true) {
    return <Loader></Loader>;
  }

  if (error) {
    return <h2>Error</h2>;
  }

  return (
    <>
      {post && (
        <>
          <h2>{post.title}</h2>
          <h3>{new Date(post.createdAt).toLocaleDateString()}</h3>
          <div>
            {post.tags.map((tag) => {
              return <p key={tag}>{tag}</p>;
            })}
          </div>
          <p>{post.content}</p>
          <button>
            <AiFillLike></AiFillLike>
            Like
          </button>
          <h3>Comments</h3>
        </>
      )}
    </>
  );
}
