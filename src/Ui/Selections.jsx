import axios from "axios";
import React, { useEffect, useState } from "react";

const Selections = () => {
  const [anime, setAnime] = useState([]);
  const [img, setImg] = useState();

  async function fetchAnime() {
    const { data } = await axios.get("https://kitsu.io/api/edge/anime");
    setAnime(data.data);
  }

  useEffect(() => {
    fetchAnime();
  }, []);

  useEffect(() => {
    const image = new Image();
    image.src = anime.attributes.posterImage.small;
    image.onload = () => {
      setImg(image);
    };
  });

  return (
    <section id="anime__selection">
      <div className="container anime__selection--container">
        <div className="row anime__selection--row">
          <div className="anime__display anime-elements">
            <div className="display__card">
              {img ? (
                <>
                  {anime.slice(0, 12).map((anime) => (
                    <>
                      <img src={img.src} className="anime__cover" alt="" />
                      <div className="show__details">
                        <p className="show__detail">
                          <i>Title:</i> {anime.attributes.canonicalTitle}
                        </p>
                        <p className="show__detail">
                          <i>Rating:</i> {anime.attributes.ageRatingGuide}
                        </p>
                        <button className="watch__btn">
                          Watch Now!{" "}
                          <i className="fa-regular fa-circle-play"></i>
                        </button>
                      </div>
                    </>
                  ))}
                </>
              ) : (
                <>
                  <div className="skeleton anime__poster--skeleton"></div>
                  <div className="skeleton anime__title--skeleton"></div>
                  <div className="skeleton anime__rating--skeleton"></div>
                </>
              )}
            </div>
            {/* <i className="fa-solid fa-arrows-spin anime__loading anime__loading-icon"></i> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Selections;
