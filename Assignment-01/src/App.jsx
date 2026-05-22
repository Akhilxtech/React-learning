import { useEffect } from "react";
import { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);

  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        setStatus("loading");
        await new Promise(resolve => setTimeout(resolve, 2000));

          const response = await fetch(
          "https://api.freeapi.app/api/v1/public/books",
          { signal: controller.signal },
        );
        const data = await response.json();

        setPosts(data.data.data);

        setStatus("success");
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("fetch aborted");
        } else {
          setStatus("error");
        }
      }
    }
    loadBooks();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      <h1>Book Details</h1>

      {status==="loading" && <h2>Loading...</h2>}
      {status==="success" && <h2>Success</h2>}

      {posts.map((book) => {
        return (
          <section key={book.id}>
            <h3>Book id: {book.id}</h3>
            <h3>Book Title: {book.volumeInfo.title}</h3>
            <h3>Book subtitle: {book.volumeInfo.subtitle}</h3>
            <div>
              <h4>Authors</h4>
              {book.volumeInfo.authors.map((author, idx) => {
                return <p key={idx + 1}>{author}</p>;
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}

export default App;
