import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";

function Modal({ showModal, setShowModal }) {
  return (
    <>
      <button id="open__modal" onClick={() => setShowModal(true)}>
        <FontAwesomeIcon
          className="open__modal-icon"
          icon="ellipsis"
        ></FontAwesomeIcon>
      </button>
      {showModal && (
        <div className="navigate__modal show">
          <div className="modal-content">
            <button
              className="close-button"
              onClick={() => setShowModal(false)}
              aria-label="Close Navigation"
            >
              <FontAwesomeIcon icon="X"></FontAwesomeIcon>
            </button>
            <Link
              className="modal__link"
              to="/"
              onClick={() => setShowModal(false)}
            >
              Home
            </Link>
            <Link
              className="modal__link"
              to="/anime-selection"
              onClick={() => setShowModal(false)}
            >
              Find Your Next Watch
            </Link>
            <button className="nav__btn" type="button">
              Contact
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Modal;
