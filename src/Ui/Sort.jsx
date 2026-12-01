import react from "react";

const Sort = ({ filterAnime }) => {
  return (
    <section id="interact">
      <div className="container interact__container">
        <div className="row interact__row">
          <div className="interactives">
            <h2 className="search__main">Search Results:</h2>
            <div className="search__filter">
              <select id="filter" onChange={(event) => filterAnime(event.target.value)}>
                <option value="" disabled selected>
                  Sort
                </option>
                <option value="A_TO_Z">Title, A to Z</option>
                <option value="Z_TO_A">Title, Z to A</option>
                <option value="AGE_RATING_LOW_TO_HIGH">Age Rating, Low to High</option>
                <option value="AGE_RATING_HIGH_TO_LOW">Age Rating, High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sort;