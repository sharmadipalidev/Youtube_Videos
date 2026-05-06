import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const getYouTubeVideos = async () => {
    const url = `https://api.freeapi.app/api/v1/public/youtube/videos?page=${page}&limit=12&query=javascript&sortBy=mostLiked`;

    try {
      setError("");

      const response = await fetch(url);
      const fetchVideo = await response.json();

      console.log(fetchVideo);

      setVideos(fetchVideo.data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load videos");
    }
  };

  useEffect(() => {
    getYouTubeVideos();
  }, [page]);

  return (
    <div>
      <h1>YouTube</h1>
      {error && <p>{error}</p>}

      <div>
        {videos.map((video) => (
          <div key={video.items?.id}>
            <img
              src={video.items?.snippet?.thumbnails?.medium?.url}
              alt={video.items?.snippet?.title}
              width="250"
            />
            <h3>{video.items?.snippet?.title}</h3>
            <p>{video.items?.snippet?.description}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <button onClick={() => setPage((prev) => prev + 1)}>Next</button>
      </div>
    </div>
  );
}

export default App;
