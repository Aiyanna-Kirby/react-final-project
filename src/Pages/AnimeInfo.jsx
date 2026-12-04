import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

const AnimeInfo = ({ data }) => {
  const [loading, setLoading] = useState(false);

  const { canonicalTitle } = useParams();
  const anime = data.find(
    (item) => item.attributes.canonicalTitle === canonicalTitle,
  );

  if (!anime) {
    return <p className="anime__info--error-state">Anime not found</p>;
  }

  return (
    <div className="container anime__info--container">
      <div className="row anime__info--row">
        <div className="title__info">
          <Link to="/animeselections">
            <h1 className="anime__info--back-btn"> ← Back to Browse </h1>
          </Link>
          {loading ? (
            new Array(5).fill(0).map((_, index) => (
              <div className="skeleton" key={index}></div>
            ))
          ) : (
            <>
              <img
                src={anime.attributes.posterImage.small}
                className="anime__info--cover"
                alt=""
              />
              <div className="show__details">
                <p className="show__detail anime__info--detail">
                  <i>Title:</i> {anime.attributes.canonicalTitle}
                </p>
                <p className="show__detail anime__info--detail">
                  <i>Rating:</i> {anime.attributes.ageRating}
                </p>
              </div>
            </>
          )}
        </div>
        <div className="anime__info">
          {loading ? (
            new Array(5).fill(0).map((_, index) => (
              <div
                className="skeleton anime__information--skeleton"
                key={index}
              ></div>
            ))
          ) : (
            <>
              <p className=" anime__information anime__rating">
                <i>Approval Rate:</i> {anime.attributes.averageRating}/100
              </p>
              <p className=" anime__information anime__length">
                <i>Length:</i> {anime.attributes.episodeCount} episodes
              </p>
              <p className=" anime__information anime__type">
                <i>Show Type:</i> Series
              </p>
              <p className=" anime__information anime__synopsis">
                <i>Summary:</i> {anime.attributes.synopsis}
              </p>
              <p className=" anime__information anime__status">
                <i>Completion Status:</i> {anime.attributes.status}
              </p>
            </>
          )}
          <div className="anime__info--btn-wrapper">
            <button className="watch__btn anime__info--btn">Watch Now!</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeInfo;
