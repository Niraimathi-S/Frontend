import { useEffect } from "react";
import { useState } from "react";
import client from "../api/client"

export const ListPosts = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState({
    isError: false,
    message: '',
    errorCode: null
  });

  useEffect(() => {
    fetchData()
  }, []);

  async function fetchData() {
    const url = '/posts?limit=10';
    try {
      const response = await client.get(url);
      setPosts(response.data.posts);
    } catch (err) {
      setError({
        isError: true,
        message: err.message,
        errorCode: err.code ?? (err.response?.status ?? null)
      });
    }
  }

  return (
    <>
      {error.isError ? <div>
        <h1>Something went wrong <br /> {error.message}</h1>
      </div>
        :
        <div className="m-8">
          <h2 className="text-2xl font-bold">Headlines</h2>
          <ul className="flex flex-wrap gap-5">
            {posts.map(post =>
              <li className=' rounded-md flex-1 basis-[calc(33.333%-20px)] bg-white p-6 rounded-lg shadow-md' key={post.id}>
                <div className="post-card">
                  <div className="post-content">
                    <h3 className="text-md font-bold">Title : {post.title}</h3>
                    <p> {post.body}</p>
                  </div>
                  <div className="reactions flex justify-between mt-4">
                    <small>Likes : {post.reactions.likes}</small>
                    <small>DisLikes : {post.reactions.dislikes}</small>
                  </div>
                </div>
              </li>
            )}
          </ul>
        </div>

      }
    </>
  )


}