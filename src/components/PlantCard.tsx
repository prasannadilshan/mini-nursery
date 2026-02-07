import React from "react";
import  {type Plant } from "../types";

type PlantCardProps = {
  plant: Plant | null;
  onDelete: (id: number) => void;
};

const PlantCard: React.FC<PlantCardProps> = ({ plant, onDelete }) => {
  if (!plant) {
    return (
      <div className="alert alert-info">Select a plant to see details.</div>
    );
  }

  const handleView = () => {
    alert(`Plant: ${plant.name}`);
  };

  return (
    <div className="card position-relative">
      <div className="position-absolute top-0 end-0 p-2 d-block">
        <button
          className="btn btn-outline-primary d-block mb-2"
          onClick={handleView}
        >
          View Details
        </button>
        <button
          className="btn btn-outline-danger d-block"
          onClick={() => onDelete(plant.id)}
        >
          Remove
        </button>
      </div>

      <div className="card-body pt-4">
        <h5 className="card-title">
          {plant.name}{" "}
          <small className="text-muted">({plant.scientificName})</small>
        </h5>
        <p className="card-text">{plant.description}</p>

        <div className="mb-2">
          <span className="badge bg-secondary me-2">{plant.difficulty}</span>
          <span className="badge bg-warning"> {plant.rarity}</span>
        </div>

        <div className="mb-3 d-flex">
          <span className="me-3 ">
            💡 Light<strong className="d-flex">{plant.light}</strong>
          </span>
          <span>
            💧 Water <strong className="d-flex ">{plant.water}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
