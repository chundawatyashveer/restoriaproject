import React from 'react'

const Preloader = () => {
  return (
    <div className="loader-wrap">
  <div className="preloader">
    <div className="preloader-close">x</div>
    <div id="handle-preloader" className="handle-preloader">
      <div className="animation-preloader">
        <div className="spinner" />
        <div className="txt-loading">
          <span data-text-preloader="R" className="letters-loading">
            R
          </span>
          <span data-text-preloader="E" className="letters-loading">
            E
          </span>
          <span data-text-preloader="S" className="letters-loading">
            S
          </span>
          <span data-text-preloader="T" className="letters-loading">
            T
          </span>
          <span data-text-preloader="O" className="letters-loading">
            O
          </span>
          <span data-text-preloader="R" className="letters-loading">
            R
          </span>
          <span data-text-preloader="I" className="letters-loading">
            I
          </span>
          <span data-text-preloader="A" className="letters-loading">
            A
          </span>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Preloader