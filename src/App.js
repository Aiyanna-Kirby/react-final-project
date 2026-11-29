import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import AnimeSelection from "./Pages/AnimeSelection";
import Nav from "./Ui/Nav";
import Footer from "./Ui/Footer";

function App() {
  return (
    <Router>
      <div className="App">
        <Nav></Nav>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route
            path="/animeselections"
            element={<AnimeSelection></AnimeSelection>}
          ></Route>
          <Route path="/animeselections/canonicalTitle"></Route>
        </Routes>
        <Footer></Footer>
      </div>
    </Router>
  );
}

export default App;
