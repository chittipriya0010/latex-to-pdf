import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { projectService } from '../../services/projectService';
import Navbar from '../../components/Shared/Navbar';
import './Dashboard.css';

const Dashboard = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const data = await projectService.getProjects();
            setProjects(data);
        } catch (error) {
            toast.error('Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProject = async () => {
        setCreating(true);
        try {
            const newProject = await projectService.createProject();
            setProjects([newProject, ...projects]);
            toast.success('Project created');
        } catch (error) {
            toast.error('Failed to create project');
        } finally {
            setCreating(false);
        }
    };

    const handleDeleteProject = async (id, e) => {
        e.preventDefault(); // Prevent navigation if clicking on link/card
        if (!window.confirm('Are you sure you want to delete this project?')) return;

        try {
            await projectService.deleteProject(id);
            setProjects(projects.filter(p => p._id !== id));
            toast.success('Project deleted');
        } catch (error) {
            toast.error('Failed to delete project');
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <div>
                        <h1>Your Projects</h1>
                        <p className="text-muted">Manage and create LaTeX documents</p>
                    </div>
                    <button
                        className="btn btn-primary create-btn"
                        onClick={handleCreateProject}
                        disabled={creating}
                    >
                        {creating ? <div className="spinner"></div> : (
                            <>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                                New Project
                            </>
                        )}
                    </button>
                </div>

                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading projects...</p>
                    </div>
                ) : projects.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📁</div>
                        <h2>No projects yet</h2>
                        <p>Create your first LaTeX project to get started.</p>
                        <button className="btn btn-primary mt-4" onClick={handleCreateProject}>
                            Create New Project
                        </button>
                    </div>
                ) : (
                    <div className="project-grid">
                        {projects.map((project) => (
                            <Link to={`/editor/${project._id}`} key={project._id} className="project-card glass-card">
                                <div className="project-card-header">
                                    <div className="project-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                            <polyline points="14 2 14 8 20 8"></polyline>
                                            <line x1="16" y1="13" x2="8" y2="13"></line>
                                            <line x1="16" y1="17" x2="8" y2="17"></line>
                                            <polyline points="10 9 9 9 8 9"></polyline>
                                        </svg>
                                    </div>
                                    <button
                                        className="btn btn-danger icon-btn"
                                        onClick={(e) => handleDeleteProject(project._id, e)}
                                        title="Delete Project"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="3 6 5 6 21 6"></polyline>
                                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                        </svg>
                                    </button>
                                </div>

                                <h3 className="project-title">{project.title}</h3>

                                <div className="project-meta">
                                    <span>Last updated: {formatDate(project.updatedAt)}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default Dashboard;
