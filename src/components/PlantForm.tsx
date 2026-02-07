import React, { useState } from "react";
import { type Plant,type Difficulty } from "../types";

type NewPlant = Omit<Plant, "id">;

type PlantFormProps = {
  onAdd: (plant: NewPlant) => void;
};

const PlantForm: React.FC<PlantFormProps> = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [light, setLight] = useState("Low");
  const [water, setWater] = useState("Low");
  const [rarity, setRarity] = useState("Common");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Plant name is required.");
      return;
    }

    setError("");

    const newPlant: NewPlant = {
      name: name.trim(),
      scientificName: scientificName.trim(),
      difficulty,
      light,
      water,
      rarity,
      description: description.trim(),
    };

    onAdd(newPlant);

    setName("");
    setScientificName("");
    setDifficulty("Easy");
    setLight("Low");
    setWater("Low");
    setRarity("Common");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-3">
      <div className="card-body">
        <h5 className="card-title mb-3">Add Plant</h5>

        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-2 d-flex gap-2">
          <input
            className="form-control flex-fill"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="form-control flex-fill"
            placeholder="Scientific Name"
            value={scientificName}
            onChange={(e) => setScientificName(e.target.value)}
          />
        </div>

        <div className="mb-2 d-flex gap-2">
          <div className="mb-2 flex-fill">
          <select
            className="form-select "
            aria-label="Difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        <div className="mb-2 flex-fill">
          <select
            className="form-select "
            aria-label="Light"
            value={light}
            onChange={(e) => setLight(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div className="mb-2 flex-fill">
          <select
            className="form-select "
            aria-label="Water"
            value={water}
            onChange={(e) => setWater(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        </div>

        <div className="mb-2">
          <select
            className="form-select"
            aria-label="Rarity"
            value={rarity}
            onChange={(e) => setRarity(e.target.value)}
          >
            <option>Common</option>
            <option>Uncommon</option>
            <option>Rare</option>
          </select>
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            aria-label="Description"
            placeholder="Short Description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="btn btn-primary " type="submit">
          Add Plant
        </button>
        <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => {
          setName("");
          setScientificName("");
          setDifficulty("Easy");
          setLight("Low");
          setWater("Low");
          setRarity("Common");
          setDescription("");
          setError("");
        }}>
          Clear
        </button>

      </div>
    </form>
  );
};

export default PlantForm;
