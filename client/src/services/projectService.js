import api from './api';

export const projectService = {
    getProjects: async () => {
        const { data } = await api.get('/projects');
        return data;
    },

    getProject: async (id) => {
        const { data } = await api.get(`/projects/${id}`);
        return data;
    },

    createProject: async (title) => {
        const { data } = await api.post('/projects', { title });
        return data;
    },

    updateProject: async (id, updates) => {
        const { data } = await api.put(`/projects/${id}`, updates);
        return data;
    },

    deleteProject: async (id) => {
        const { data } = await api.delete(`/projects/${id}`);
        return data;
    },

    compileProject: async (id, content) => {
        const response = await api.post(
            `/projects/${id}/compile`,
            { content },
            { responseType: 'blob', timeout: 120000 } // 2 min timeout for LaTeX compile + package downloads
        );
        return response.data; // Blob
    },
};
