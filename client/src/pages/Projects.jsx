
import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectFormModal from '../components/projects/ProjectFormModal';
import { getProjects } from '../api/projects';
import { PROJECT_STATUS, PRIORITY, toOptions } from '../utils/constants';
import { parseApiError } from '../utils/helpers';
import './Projects.css';

const statusFilterOptions = [
  { value: 'all', label: 'All statuses' },
  ...toOptions(PROJECT_STATUS),
];

const priorityFilterOptions = [
  { value: 'all', label: 'All priorities' },
  ...toOptions(PRIORITY),
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchProjects() {
      setLoading(true);
      setError('');

      const params = {};

      if (search.trim()) params.search = search.trim();
      if (statusFilter !== 'all') params.status = statusFilter;
      if (priorityFilter !== 'all') params.priority = priorityFilter;

      try {
        const data = await getProjects(params);

        if (active) {
          setProjects(data);
        }
      } catch (err) {
        if (active) {
          setError(parseApiError(err).message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProjects();

    return () => {
      active = false;
    };
  }, [search, statusFilter, priorityFilter, refreshKey]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            Everything you are working on, in one place.
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>New project</Button>
      </div>

      <div className="projects__filters">
        <Input
          placeholder="Search projects…"
          aria-label="Search projects"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Input
          as="select"
          aria-label="Filter by status"
          options={statusFilterOptions}
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        />

        <Input
          as="select"
          aria-label="Filter by priority"
          options={priorityFilterOptions}
          value={priorityFilter}
          onChange={(event) => setPriorityFilter(event.target.value)}
        />
      </div>

      {loading ? (
        <p className="projects__empty">Loading projects...</p>
      ) : error ? (
        <p className="projects__empty">{error}</p>
      ) : projects.length === 0 ? (
        <p className="projects__empty">
          No projects match your filters.
        </p>
      ) : (
        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              progress={0}
            />
          ))}
        </div>
      )}

          <ProjectFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSuccess={() => {
            setRefreshKey((current) => current + 1)}
          }
      />
    </div>
  );
}
