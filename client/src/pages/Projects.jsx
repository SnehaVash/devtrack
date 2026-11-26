
import { useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectFormModal from '../components/projects/ProjectFormModal';
import { sampleProjects, sampleTasks } from '../data/sampleData';
import { PROJECT_STATUS, PRIORITY, toOptions } from '../utils/constants';
import { calculateProgress } from '../utils/helpers';
import './Projects.css';

const statusFilterOptions = [{ value: 'all', label: 'All statuses' }, ...toOptions(PROJECT_STATUS)];
const priorityFilterOptions = [{ value: 'all', label: 'All priorities' }, ...toOptions(PRIORITY)];

export default function Projects() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const visibleProjects = sampleProjects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || project.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Everything you are working on, in one place.</p>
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

      {visibleProjects.length === 0 ? (
        <p className="projects__empty">No projects match your filters.</p>
      ) : (
        <div className="projects__grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              progress={calculateProgress(sampleTasks.filter((task) => task.project === project._id))}
            />
          ))}
        </div>
      )}

      <ProjectFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
