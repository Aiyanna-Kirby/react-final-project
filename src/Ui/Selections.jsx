import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Selections = () => {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState();
  const [originalAnime, setOriginalAnime] = useState([]);

  async function fetchAnime() {
    console.log("Fetching anime...");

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
    <section id="anime__selection">
      <div className="container anime__selection--container">
        <div className="row anime__selection--row">
          <div className="anime__display anime-elements" key={anime.id}>
            {loading ? (
              new Array(12).fill(0).map((_, index) => (
                <div className="display__card">
                  <div className="skeleton anime__poster--skeleton"></div>
                  <div className="skeleton anime__title--skeleton"></div>
                  <div className="skeleton anime__rating--skeleton"></div>
                </div>
              ))
            ) : (
              <>
                {anime.slice(0, 12).map((anime) => (
                  <div className="display__card" key={anime.id}>
                    <img
                      src={anime.attributes.posterImage.small}
                      className="anime__cover"
                      alt=""
                    />
                    <div className="show__details">
                      <p className="show__detail">
                        <i>Title:</i> {anime.attributes.canonicalTitle}
                      </p>
                      <p className="show__detail">
                        <i>Rating:</i> {anime.attributes.ageRatingGuide}
                      </p>
                      <Link
                        to={`/animeselections/${anime.attributes.canonicalTitle}`}
                      >
                        <button className="watch__btn">More Info!</button>
                      </Link>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Selections;
