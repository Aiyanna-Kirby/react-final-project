import React from "react";

const Sort = () => {
  return (
    <section id="interact">
      <div className="container interact__container">
        <div className="row interact__row">
          <div className="interactives">
            <h2 className="search__main">Search Results:</h2>
            <div className="search__filter">
              <h4 className="search__filter--title">Search Filter:</h4>
              <select id="filter" onchange="filteranimeData(event)">
                <option value="" disabled selected>
                  Sort
                </option>
                <option value="LOW_TO_HIGH">Length, Low to High</option>
                <option value="HIGH_TO_LOW">Length, High to Low</option>
                <option value="A_TO_Z">Title, A to Z</option>
                <option value="Z_TO_A">Title, Z to A</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sort;