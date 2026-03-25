import React from 'react'

export default function Middle() {
  return (
    <div className="w3-col m7">

      {/* Crear post */}
      <div className="w3-row-padding">
        <div className="w3-col m12">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h6 className="w3-opacity">Social Media template by w3.css</h6>

              <p contentEditable={true} className="w3-border w3-padding">
                Status: Feeling Blue
              </p>

              <button className="w3-button w3-theme">
                <i className="fa fa-pencil"></i> Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Post 1 */}
      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />

        <img
          src="https://www.w3schools.com/w3images/avatar2.png"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: "60px" }}
        />

        <span className="w3-right w3-opacity">1 min</span>

        <h4>John Doe</h4>

        <hr className="w3-clear" />

        <p>Lorem ipsum dolor sit amet...</p>

        <div className="w3-row-padding" style={{ margin: "0 -16px" }}>
          <div className="w3-half">
            <img
              src="https://www.w3schools.com/w3images/lights.jpg"
              style={{ width: "100%" }}
              className="w3-margin-bottom"
            />
          </div>

          <div className="w3-half">
            <img
              src="https://www.w3schools.com/w3images/nature.jpg"
              style={{ width: "100%" }}
              className="w3-margin-bottom"
            />
          </div>
        </div>

        <button className="w3-button w3-theme-d1 w3-margin-bottom">
          👍 Like
        </button>

        <button className="w3-button w3-theme-d2 w3-margin-bottom">
          💬 Comment
        </button>
      </div>

      {/* Post 2 */}
      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <br />

        <img
          src="https://www.w3schools.com/w3images/avatar5.png"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: "60px" }}
        />

        <span className="w3-right w3-opacity">16 min</span>

        <h4>Jane Doe</h4>

        <hr className="w3-clear" />

        <p>Lorem ipsum dolor sit amet...</p>

        <button className="w3-button w3-theme-d1 w3-margin-bottom">
          👍 Like
        </button>

        <button className="w3-button w3-theme-d2 w3-margin-bottom">
          💬 Comment
        </button>
      </div>

    </div>
  )
}
