import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Sort from "../Ui/Sort";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const AnimeSelection = ({ anime, loading, setAnime }) => {
  const [search, setSearch] = useState("");

  function filterAnime(filter) {
    if (filter === "A_TO_Z") {
      setAnime(
        anime
          .slice()
          .sort((a, b) =>
            a.attributes.canonicalTitle.localeCompare(
              b.attributes.canonicalTitle,
            ),
          ),
      );
    }

    if (filter === "Z_TO_A") {
      setAnime(
        anime
          .slice()
          .sort((a, b) =>
            b.attributes.canonicalTitle.localeCompare(
              a.attributes.canonicalTitle,
            ),
          ),
      );
    }

    if (filter === "AGE_RATING_LOW_TO_HIGH") {
      setAnime(
        anime
          .slice()
          .sort((a, b) =>
            a.attributes.ageRating.localeCompare(b.attributes.ageRating),
          ),
      );
    }

    if (filter === "AGE_RATING_HIGH_TO_LOW") {
      setAnime(
        anime
          .slice()
          .sort((a, b) =>
            b.attributes.ageRating.localeCompare(a.attributes.ageRating),
          ),
      );
    }
  }

  async function searchAnime(event) {
    event.preventDefault();

    const searchTerm = document.getElementById("search-area").value.trim();

    const { data } = await axios.get(
      `https://kitsu.io/api/edge/anime?filter[text]=${searchTerm}`,
    );

    const results = data.data.filter((item) =>
      item.attributes.canonicalTitle
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

    setAnime(results);
  }

  function filterTitles(event) {
    setSearch(event.target.value);
  }

  return (
    <>
      <Sort filterAnime={filterAnime}></Sort>
      <>
        <>
          <form className="search__form" onSubmit={searchAnime}>
            <input
              onChange={filterTitles}
              type="search"
              placeholder="Browse Anime Here..."
              id="search-area"
              class="search__area"
            />
            <button
              onClick={searchAnime}
              class="search__btn btn"
              id="search-button"
            >
              {<FontAwesomeIcon icon="magnifying-glass"></FontAwesomeIcon>}
            </button>
          </form>
        </>
        <>
          <section id="anime__selection">
            <div className="container anime__selection--container">
              <div className="row anime__selection--row">
                <div className="anime__display">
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
                      {anime.length === 0 && (
                        <>
                          <h1 className="error__on-search">
                            すみません! No Anime Found! c( O.O )ɔ
                          </h1>
                          <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLTTHdTy6vS79SQ4I6R-N0a3OlKVLP-2IyDDGnaVBGQA&s=10"
                            alt=""
                            className="error__on-search-img"
                          ></img>
                        </>
                      )}
                      {anime.slice(0, 12).map((anime) => (
                        <div className="display__card">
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
                              <i>Rating:</i> {anime.attributes.ageRating}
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
        </>
      </>
    </>
  );
};

export default AnimeSelection;
