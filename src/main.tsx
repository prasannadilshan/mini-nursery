import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import { type Plant } from "./types";

const plants: Plant[] = [
  {
    id: 1,
    name: "Pilea peperomioides",
    scientificName: "Pilea peperomioides",
    difficulty: "Easy",
    light: "Bright",
    water: "Moderate",
    rarity: "Uncommon",
    description: "Coin-shaped leaves; easy to propagate; prefers bright, indirect light."
  },
  {
    id: 2,
    name: "String of Hearts",
    scientificName: "Ceropegia woodii",
    difficulty: "Medium",
    light: "Medium",
    water: "Low",
    rarity: "Rare",
    description: "A trailing succulent-like plant with beautiful heart-shaped leaves."
  },
  {
    id: 3,
    name: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "Very tough plant that thrives on neglect; perfect for beginners."
  }
];

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {React.createElement(App as React.ComponentType<{ plants: import("./types").Plant[] }>, { plants })}
  </React.StrictMode>
);
