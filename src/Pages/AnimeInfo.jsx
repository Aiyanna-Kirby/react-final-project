import React from "react";
import { Link, useParams } from "react-router-dom";

const AnimeInfo = ({ data }) => {
  const { canonicalTitle } = useParams();
  const anime = data.find((item) => item.attributes.canonicalTitle === canonicalTitle);

  if (!anime) {
    return <p>Anime not found</p>;
  }

  return (
    <div className="container anime__info--container">
      <div className="row anime__info--row">
        <div className="title__info">
          <Link to="/animeselections">
            <h1 className="anime__info--back-btn"> ← Back to Browse </h1>
          </Link>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtAOyPGkmM3DD2LZzOfKgU9HA85qc3tFm0x1UuqvhJCg&s"
            className="anime__info--cover"
            alt=""
          />
          <div className="show__details">
            <p className="show__detail anime__info--detail">
              <i>Title:</i> Haikyuu
            </p>
            <p className="show__detail anime__info--detail">
              <i>Rating:</i> 14+
            </p>
          </div>
        </div>
        <div className="anime__info">
          <p className=" anime__information anime__rating">4.6/5 stars</p>
          <p className=" anime__information anime__length">4 seasons</p>
          <p className=" anime__information anime__type">Series</p>
          <p className=" anime__information anime__synopsis">
            Haikyuu!! is a Japanese sports drama manga series written and
            illustrated by Haruichi Furudate.
          </p>
          <p className=" anime__information anime__status">Completed</p>
          <div className="anime__info--btn-wrapper">
            <button className="watch__btn anime__info--btn">Watch Now!</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeInfo;
