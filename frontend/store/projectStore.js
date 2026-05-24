import { create } from 'zustand';
import api from '@/lib/api';

export const useProjectStore = create((set) => ({
  projects: [],
  currentProject: null,
  pagination: null,
  isLoading: false,

  fetchProjects: async (params = {}) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/projects', { params });
      set({
        projects: data.projects,
        pagination: data.pagination,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },

  fetchProject: async (id) => {
    const { data } = await api.get(`/projects/${id}`);
    set({ currentProject: data.project });
    return data.project;
  },

  clearCurrent: () => set({ currentProject: null }),
}));
