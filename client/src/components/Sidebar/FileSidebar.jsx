import { Link } from 'react-router-dom';
import './FileSidebar.css';

const FileSidebar = ({ project }) => {
    if (!project) return <div className="file-sidebar skeleton"></div>;

    return (
        <div className="file-sidebar">
            <div className="sidebar-header">
                <Link to="/" className="back-btn" title="Back to Dashboard">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                </Link>
                <div className="project-info">
                    <h2>{project.title}</h2>
                    <span className="project-status">Auto-saved</span>
                </div>
            </div>

            <div className="sidebar-content">
                <div className="section-title">Files</div>
                <div className="file-list">
                    <div className="file-item active">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        main.tex
                    </div>
                    {/* Note: Multi-file support can be added here in the future */}
                </div>
            </div>
        </div>
    );
};

export default FileSidebar;
