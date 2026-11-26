import { Link, useParams } from 'react-router-dom';

export default function ProjectDetails() {
  const { projectId } = useParams();

  return (
    <div>
      <h1 className="page-title">Project Details</h1>
      <p className="page-subtitle">Project ID: {projectId}</p>
      <p className="page-subtitle">
        <Link to="/projects">← Back to projects</Link>
      </p>
    </div>
  );
}