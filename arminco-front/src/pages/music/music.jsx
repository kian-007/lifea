import { useState, useEffect } from "react";
import { useMusic } from "../../contexts/musicContext";
import "./music.css";

const API_URL = import.meta.env.VITE_API_URL;

function MusicPage() {
  const [files, setFiles] = useState([]);
  const { current, setCurrent } = useMusic();

  useEffect(() => {
    fetch(`${API_URL}/api/songs`)
      .then((res) => res.json())
      .then((data) => setFiles(data));
  }, []);

  return (
    <div className="music">
      <div className="musicContainer">
        {/* {current && (
        <div
          style={{
            justifyContent: "flex-start",
            alignItems: "flex-start",
            marginBottom: "40px",
          }}
        >
          <p>Now playing: {current}</p>
        </div>
      )} */}

        <div className="musicIncludes">
          <ul>
            {files.map((name) => (
              <li
                key={name}
                className={name === current ? "playing" : ""}
                onClick={() => setCurrent(name)}
                style={{
                  cursor: "pointer",
                }}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MusicPage;
