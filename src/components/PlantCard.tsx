import { type Plant } from "../types";

export default function PlantCard({ plant }: { plant: Plant }) {
  if (!plant) return null;

  const lightIcons: Record<string, string> = {
    Low: "🌑",
    Medium: "💡",
    Bright: "🔆"
  };

  const waterIcons: Record<string, string> = {
    Low: "💧",
    Moderate: "💧💧",
    Frequent: "💧💧💧"
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex mb-2">
          <h3 className="card-title flex-grow-1">
            {plant.name}{" "}
            <small className="text-muted">({plant.scientific})</small>
          </h3>
          <button className="btn btn-outline-primary me-0" >
            View
          </button>
        </div>
        <div className="d-flex">
          <p className="card-text flex-grow-1 ">{plant.description}</p>
          <button className="btn btn-outline-danger ms-1" >
            Buy (UI-only)
          </button>
        </div>

        <div className="mb-2">
          <span className="badge bg-secondary me-2">{plant.difficulty}</span>
          {plant.rarity && (
            <span className="badge bg-warning text-dark">{plant.rarity}</span>
          )}
        </div>

        <div className="d-flex">
          <p className="mb-1 me-4">
            <strong>Light</strong>
            <div>
              {lightIcons[plant.light]} {plant.light}
            </div>
          </p>

          <p className="mb-3">
            <strong>Water</strong> 
            <div>{waterIcons[plant.water]} {plant.water}</div>
          </p>
        </div>
      </div>
    </div>
  );
}
