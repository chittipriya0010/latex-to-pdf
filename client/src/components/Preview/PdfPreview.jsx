import { useState } from 'react';
import './PdfPreview.css';

const PdfPreview = ({ url, isCompiling, error, projectTitle, onDownload }) => {
    const [isFullscreen, setIsFullscreen] = useState(false);

    return (
        <>
            <div className="pdf-preview-container">

                {/* PDF Pane Header toolbar */}
                {url && !error && (
                    <div className="pdf-pane-toolbar">
                        <span className="pdf-pane-label">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                            PDF Preview
                        </span>
                        <div className="pdf-pane-actions">
                            <button className="pdf-action-btn" onClick={() => setIsFullscreen(true)} title="Full Screen View">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                                    <path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                                </svg>
                                Full View
                            </button>
                            <button className="pdf-action-btn pdf-action-btn--green" onClick={onDownload} title="Download PDF">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                                Download
                            </button>
                        </div>
                    </div>
                )}

                {isCompiling && (
                    <div className="preview-overlay">
                        <div className="spinner large-spinner"></div>
                        <p>Compiling document...</p>
                        <span className="preview-overlay-hint">This may take a moment on the first compile</span>
                    </div>
                )}

                {error && !isCompiling && (
                    <div className="preview-error">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        <h3>Compilation Error</h3>
                        <p>{error}</p>
                    </div>
                )}

                {url && !error && (
                    <iframe
                        src={`${url}#view=FitH&toolbar=1`}
                        title="PDF Preview"
                        className="pdf-iframe"
                        frameBorder="0"
                    ></iframe>
                )}

                {!url && !error && !isCompiling && (
                    <div className="preview-empty">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                        <p>Click <strong>"Compile"</strong> to generate PDF</p>
                        <span>Your LaTeX will be rendered as a PDF here</span>
                    </div>
                )}
            </div>

            {/* Full-Screen Modal */}
            {isFullscreen && url && (
                <div className="pdf-fullscreen-backdrop" onClick={() => setIsFullscreen(false)}>
                    <div className="pdf-fullscreen-modal" onClick={e => e.stopPropagation()}>
                        <div className="pdf-fullscreen-toolbar">
                            <span className="pdf-fullscreen-title">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg>
                                {projectTitle || 'Document'} — Full Preview
                            </span>
                            <div className="pdf-fullscreen-actions">
                                <button className="pdf-action-btn pdf-action-btn--green" onClick={onDownload}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    Download PDF
                                </button>
                                <button className="pdf-close-btn" onClick={() => setIsFullscreen(false)} title="Close">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <iframe
                            src={`${url}#view=FitH&toolbar=1&navpanes=1&scrollbar=1`}
                            title="PDF Full View"
                            className="pdf-fullscreen-iframe"
                            frameBorder="0"
                        ></iframe>
                    </div>
                </div>
            )}
        </>
    );
};

export default PdfPreview;
