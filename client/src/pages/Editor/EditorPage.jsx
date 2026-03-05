import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { projectService } from '../../services/projectService';
import FileSidebar from '../../components/Sidebar/FileSidebar';
import CodeEditor from '../../components/Editor/CodeEditor';
import PdfPreview from '../../components/Preview/PdfPreview';
import './EditorPage.css';

// Custom hook for debouncing
function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

const EditorPage = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(true);

    // Compiling
    const [pdfUrl, setPdfUrl] = useState(null);
    const [isCompiling, setIsCompiling] = useState(false);
    const [compileError, setCompileError] = useState(null);

    // Debounce content saving (1.5 seconds)
    const debouncedContent = useDebounce(content, 1500);
    const initialLoadRef = useRef(true);

    // Fetch project
    useEffect(() => {
        const fetchProject = async () => {
            try {
                const data = await projectService.getProject(id);
                setProject(data);
                setContent(data.content);
            } catch (error) {
                toast.error('Failed to load project or project not found');
            } finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [id]);

    // Auto-save on content change
    useEffect(() => {
        if (initialLoadRef.current) {
            if (content !== '') initialLoadRef.current = false;
            return;
        }

        if (debouncedContent !== project?.content) {
            const saveContent = async () => {
                try {
                    await projectService.updateProject(id, { content: debouncedContent });
                    // Optional: Show subtle saving indicator instead of toast for auto-saves
                } catch (error) {
                    toast.error('Failed to auto-save');
                }
            };
            saveContent();
        }
    }, [debouncedContent, id, project?.content]);

    // Clean up object URLs
    useEffect(() => {
        return () => {
            if (pdfUrl) URL.revokeObjectURL(pdfUrl);
        };
    }, [pdfUrl]);

    const handleCompile = async () => {
        if (!content.trim()) return;

        setIsCompiling(true);
        setCompileError(null);

        // Save first
        try {
            await projectService.updateProject(id, { content });
        } catch (e) {
            // Intentionally ignore save error to try compiling anyway
        }

        try {
            const pdfBlob = await projectService.compileProject(id, content);

            // Cleanup previous url
            if (pdfUrl) URL.revokeObjectURL(pdfUrl);

            const newPdfUrl = URL.createObjectURL(pdfBlob);
            setPdfUrl(newPdfUrl);
            toast.success('Compiled successfully!');
        } catch (error) {
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const errData = JSON.parse(reader.result);
                    setCompileError(errData.message || 'Compilation failed');
                } catch (e) {
                    setCompileError('Compilation failed due to a syntax error in your LaTeX code.');
                }
            };
            if (error.response?.data instanceof Blob) {
                reader.readAsText(error.response.data);
            } else {
                setCompileError(error.response?.data?.message || error.message || 'Failed to compile');
            }
            toast.error('Compilation failed');
        } finally {
            setIsCompiling(false);
        }
    };

    const handleDownload = () => {
        if (!pdfUrl) {
            toast.error('Please compile the document first');
            return;
        }
        const a = document.createElement('a');
        a.href = pdfUrl;
        a.download = `${project.title || 'document'}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-deep)' }}>
                <div className="spinner large-spinner"></div>
            </div>
        );
    }

    return (
        <div className="editor-layout">
            {/* Top Navbar Contextual to Editor */}
            <header className="editor-toolbar">
                <div className="toolbar-left">
                    {/* Logo only here, sidebar has the back button */}
                </div>

                <div className="toolbar-center">
                    <input
                        type="text"
                        className="project-title-input"
                        value={project?.title || 'Untitled'}
                        onChange={async (e) => {
                            const newTitle = e.target.value;
                            setProject({ ...project, title: newTitle });
                            try {
                                await projectService.updateProject(id, { title: newTitle });
                            } catch (err) { } // silent fail for title debounce
                        }}
                    />
                </div>

                <div className="toolbar-right">
                    <button
                        className="btn btn-primary"
                        onClick={handleCompile}
                        disabled={isCompiling}
                    >
                        {isCompiling ? (
                            <div className="spinner" style={{ width: '14px', height: '14px', borderWidth: '2px' }}></div>
                        ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                        )}
                        {isCompiling ? 'Compiling...' : 'Compile'}
                    </button>
                </div>
            </header>

            <div className="editor-workspace">
                <FileSidebar project={project} />

                <main className="editor-split-pane">
                    {/* Code Editor Pane */}
                    <div className="pane left-pane">
                        <CodeEditor
                            value={content}
                            onChange={(newContent) => setContent(newContent)}
                        />
                    </div>

                    {/* Resize Handle (Visual only for now) */}
                    <div className="pane-resizer"></div>

                    {/* PDF Preview Pane */}
                    <div className="pane right-pane">
                        <PdfPreview
                            url={pdfUrl}
                            isCompiling={isCompiling}
                            error={compileError}
                            projectTitle={project?.title}
                            onDownload={handleDownload}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default EditorPage;
