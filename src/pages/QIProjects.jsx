import React from 'react'
import './QIProjects.css'

function QIProjects() {
  const projects = [
    { name: "Maternal Health Initiative", lga: "Gombe", progress: 75, status: "Active" },
    { name: "Child Vaccination Program", lga: "Dukku", progress: 60, status: "Active" },
    { name: "Staff Training Program", lga: "Kwami", progress: 90, status: "Completed" },
    { name: "Supply Chain Optimization", lga: "Funakaye", progress: 45, status: "Urgent" },
    { name: "Data Quality Improvement", lga: "Nafada", progress: 30, status: "At Risk" }
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>QI Projects</h1>
        <button className="btn-primary">+ New Project</button>
      </div>

      <div className="projects-stats">
        <div className="project-stat">
          <div className="stat-value">17</div>
          <div>Total Projects</div>
        </div>
        <div className="project-stat">
          <div className="stat-value">12</div>
          <div>Active</div>
        </div>
        <div className="project-stat">
          <div className="stat-value">5</div>
          <div>Completed</div>
        </div>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.lga}</p>
            </div>
            <div className="project-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <span className="progress-text">{project.progress}%</span>
            </div>
            <div className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
              {project.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default QIProjects