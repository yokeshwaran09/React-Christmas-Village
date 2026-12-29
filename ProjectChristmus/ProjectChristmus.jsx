
import React, { useState } from "react";
import "./ProjectChristmus.css";


function ProjectChristmus() {
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [lightsOn, setLightsOn] = useState(true);
  const [snowOn, setSnowOn] = useState(true);
  const [surprise, setSurprise] = useState("");

  const houses = [
    {
      name: "Santa's House",
      emoji: "🎅",
      description: "Welcome to Santa's magical home!",
      message: "Santa is preparing your Christmas gifts. 🎁",
    },
    {
      name: "Candy Shop",
      emoji: "🍭",
      description: "A sweet little Christmas shop.",
      message: "Enjoy unlimited Christmas candies! 🍬",
    },
    {
      name: "Toy Factory",
      emoji: "🧸",
      description: "Where Christmas toys come alive.",
      message: "The elves are making something special! 🎄",
    },
    {
      name: "Christmas Bakery",
      emoji: "🍪",
      description: "Fresh cookies and Christmas cakes.",
      message: "A warm cookie is waiting for you! 🍪",
    },
    {
      name: "Gift House",
      emoji: "🎁",
      description: "A house full of magical gifts.",
      message: "You deserve a wonderful Christmas! ❤️",
    },
    {
      name: "Snowman House",
      emoji: "⛄",
      description: "Meet the happiest snowman in town.",
      message: "Let it snow, let it snow! ❄️",
    },
  ];

  const wishes = [
    "May your Christmas be filled with happiness! 🎄",
    "Wishing you love, peace and lots of gifts! 🎁",
    "May your dreams come true this Christmas! ⭐",
    "Have a magical and wonderful Christmas! ❤️",
  ];

  const openHouse = (house) => {
    setSelectedHouse(house);
    setSurprise("");
  };

  const showWish = () => {
    const random = Math.floor(Math.random() * wishes.length);
    setSurprise(wishes[random]);
  };

  return (
    <div className="village">

      {snowOn && (
        <div className="snow">
          {Array.from({ length: 35 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${5 + Math.random() * 8}s`,
              }}
            >
              ❄
            </span>
          ))}
        </div>
      )}

      <nav className="navbar">
        <h2>🎄 Christmas Village</h2>

        <div className="controls">
          <button onClick={() => setLightsOn(!lightsOn)}>
            {lightsOn ? "💡 Lights ON" : "🌙 Lights OFF"}
          </button>

          <button onClick={() => setSnowOn(!snowOn)}>
            {snowOn ? "❄ Snow ON" : "☀ Snow OFF"}
          </button>
        </div>
      </nav>

      <header className="hero">
        <p className="subtitle">WELCOME TO THE MAGICAL WORLD</p>
        <h1>Explore Christmas Village</h1>
        <p>
          A little village filled with magic, surprises and Christmas joy.
        </p>
        <a href="#houses" className="explore-btn">
          Explore the Village ↓
        </a>
      </header>

      <section className="village-scene">
        <div className={`big-tree ${lightsOn ? "glow" : ""}`}>
          🎄
        </div>
        <div className="tree-text">
          ✨ Merry Christmas ✨
        </div>
      </section>

      <section className="houses-section" id="houses">
        <h2>🏠 Discover the Christmas Houses</h2>
        <p>Click on any house to discover its little surprise!</p>

        <div className="house-grid">
          {houses.map((house, index) => (
            <div
              className={`house-card ${lightsOn ? "glow" : ""}`}
              key={index}
              onClick={() => openHouse(house)}
            >
              <div className="house-emoji">{house.emoji}</div>
              <h3>{house.name}</h3>
              <p>{house.description}</p>
              <button>Explore House →</button>
            </div>
          ))}
        </div>
      </section>

      <section className="wish-section">
        <h2>🎁 Your Christmas Surprise</h2>
        <p>Click below to receive a special Christmas wish.</p>

        <button onClick={showWish}>
          Open My Surprise 🎄
        </button>

        {surprise && <h3 className="surprise">{surprise}</h3>}
      </section>

      <footer>
        <h2>🎄 Merry Christmas & Happy New Year! 🎅</h2>
        <p>Made with ❤️ using React.js</p>
      </footer>

      {selectedHouse && (
        <div className="modal-overlay" onClick={() => setSelectedHouse(null)}>
          <div
            className="house-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedHouse(null)}
            >
              ✕
            </button>

            <div className="modal-emoji">{selectedHouse.emoji}</div>
            <h2>{selectedHouse.name}</h2>
            <p>{selectedHouse.description}</p>
            <h3>{selectedHouse.message}</h3>

            <button onClick={() => setSelectedHouse(null)}>
              Back to Village
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default ProjectChristmus;
