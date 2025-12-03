import { useState } from "react";
import PlantList from "./components/PlantList";
import PlantCard from "./components/PlantCard";
import PlantForm from "./components/PlantForm";
import { type Plant } from "./types";
import Banner from "./components/Banner";

export default function App({ plants }: { plants: Plant[] }) {
  const [selectedId, setSelectedId] = useState<number | null>(plants[0].id);

  const selectedPlant = plants.find((p) => p.id === selectedId)!;

  return (

     <div>
      <Banner>
        <h2 className="text-center">🌱 Welcome to the Mini Plant Manager</h2>
        <p className="text-center">
          Add, view, filter and manage your plants easily — plus fetch people
          from an API!
        </p>
      </Banner>

    <div className="container py-4">
      <div className="row">
        
        {/* LEFT COLUMN */}
        <div className="col-md-4">
          <input
            className="form-control mb-3"
            placeholder="Search plants (UI-only)"
          />

          <PlantList
            plants={plants}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId(id)}
          />

          <button className="btn btn-secondary w-100 mt-3" disabled>
            Reset Selection (UI-only)
          </button>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-md-8">
          <PlantForm />
          <PlantCard plant={selectedPlant} />
        </div>
      </div>
    </div>
    </div>
  );
}
