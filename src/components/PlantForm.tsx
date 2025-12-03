export default function PlantForm() {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>Add New Plant (UI-only)</h5>
        <div className="d-flex">
          <input
            className="form-control mb-2 me-2"
            placeholder="Plant name"
            
          />
          <input
            className="form-control mb-2"
            placeholder="Scientific name"
            
          />
        </div>

        <div className="d-flex">
          <select className="form-select mb-2 me-2" >
            <option>Difficulty</option>
          </select>

          <select className="form-select mb-2 me-2" >
            <option>Light</option>
          </select>

          <select className="form-select mb-2 me-2" >
            <option>Water</option>
          </select>
        </div>

        <textarea
          className="form-control mb-2"
          placeholder="Description"
          
        />

        <button className="btn btn-primary me-2" >
          Add Plant
        </button>
        <button className="btn btn-outline-primary">Clear</button>
      </div>
    </div>
  );
}
