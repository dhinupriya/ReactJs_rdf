import React, { useEffect, useState } from "react";

function App() {
  const [rdfData, setRdfData] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/employees/1/rdf")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch RDF data");
        }
        return response.text();
      })
      .then((data) => setRdfData(data))
      .catch((error) => setError(error.message));
  }, []);

  return (
    <div>
      <h1>Employee RDF View</h1>
      {error && <p>{error}</p>}
      <pre>{rdfData}</pre>
    </div>
  );
}

export default App;