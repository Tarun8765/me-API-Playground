import { useState, useEffect } from "react";

function Projects() {
  const [projects, setProjects] = useState(null);
  useEffect(() => {
    fetch("http://localhost:5000/api/profile")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);
  return (
    <div>
      <table className="table-responsive borderd">
        <thead>
          <tr>
            <td>ProjectName</td>
            <td>ProjectUrl</td>
            <td>ProjectUrl</td>
          </tr>
        </thead>
        <tbody>
          {projects?.projects?.map((items, index) => {
            return (
              <tr key={index}>
                <td>{items.title}</td>
                <td>{items.description}</td>
                <td>{items.links[0]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Projects;
