import React from "react";
import type { Plant } from "../types";

type PlantListProps = {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (plant: Plant) => void;
};

const PlantList: React.FC<PlantListProps> = ({
  plants,
  selectedId,
  onSelect,
}) => {
  return (
    <ul className="list-group">
      {plants.map((p) => (
        <li
          key={p.id}
          className={
            "list-group-item d-flex justify-content-between align-items-center " +
            (p.id === selectedId ? "active bg-success" : "")
          }
          style={{ cursor: "pointer" }}
          onClick={() => onSelect(p)}
        >
            <div>
            <h6 className="mb-0">{p.name}</h6>
            <small className={p.id === selectedId ? "text-light" : "text-muted"}>
              {p.scientificName}
            </small>
            </div>
            <div className="text-end">
            <span className="badge bg-success me-1">{p.difficulty}</span>
            <span className="badge bg-info">{p.rarity}</span>
            </div>
        </li>
      ))}
    </ul>
  );
};

export default PlantList;
