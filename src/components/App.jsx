// create your App component here

import { useEffect, useState } from "react";
import styles from "./App.module.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState("");

  async function fetchImage() {
    setLoading(true);
    try {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");
      if (!response.ok) {
        throw Error(`server error ${response.status}`);
      }
      const data = await response.json();
      setImage(data.message);
      setLoading(false);
    } catch (e) {
      console.log(`Fetch request failed error:${e.message}`);
    }
  }

  useEffect(() => {
    fetchImage();
  }, []);

  return (
    <div className={styles.App}>
      <h3>Display random image</h3>
      <section>
        {loading && <p>Loading...</p>}
        <img src={image} alt="dog image" />
        <button onClick={fetchImage}>New image</button>
      </section>
    </div>
  );
}

export default App;
