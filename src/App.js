import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import AnimeSelection from "./Pages/AnimeSelection";
import AnimeInfo from "./Pages/AnimeInfo";
import Nav from "./Ui/Nav";
import Footer from "./Ui/Footer";
import axios from "axios";
import Modal from "./Ui/Modal";

function App() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [originalAnime, setOriginalAnime] = useState([]);

  async function fetchAnime() {
    setLoading(true);
    const { data } = await axios.get("https://kitsu.io/api/edge/anime");
    setAnime(data.data);
    setOriginalAnime(data.data);
    setLoading(false);
  }

  useEffect(() => {
    fetchAnime();
  }, []);

  return (
    <Router>
      <div className="App">
        <Nav></Nav>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route
            path="/animeselections"
            element={
              <AnimeSelection anime={anime} loading={loading} setAnime={setAnime} originalAnime={originalAnime}></AnimeSelection>
            }
          ></Route>
          <Route
            path="/animeselections/:canonicalTitle"
            element={<AnimeInfo data={anime}></AnimeInfo>}
          />
        </Routes>
        <Modal showModal={showModal} setShowModal={setShowModal}></Modal>

        <Footer></Footer>
      </div>
    </Router>
  );
}

export default App;
