import api from "../api/axiosApi";

export const boardAPI = {
  list: async (page) => {
    const response = await api.get(`/api/v1/board?page=${page}`);
    // console.log("data>>>>>>", response.data);
    return response.data.response;
  },
  get: async (noticeId) => {
    const response = await api.get(`/api/v1/board/${noticeId}`);
    // console.log("data>>>>>>", response.data);
    return response.data.response;
  },

  create: async (formData) => {
    const response = await api.post(`/api/v1/board`, formData, {
      headers: { "Content-type": "multipart/form-data" },
    });
    // console.log("data>>>>>>", response.data);
    return response.data.response;
  },

  update: async (formData) => {
    const response = await api.put(`/api/v1/board`, formData, {
      headers: { "Content-type": "multipart/form-data" },
    });
    // console.log("data>>>>>>", response.data);
    return response.data.response;
  },

  delete: async (noticeId) => {
    const response = await api.delete(`/api/v1/board/${noticeId}`);
    // console.log("data>>>>>>", response.data);
    return response.data.response;
  },

  deleteFile: async (fileId) => {
    const response = await api.delete(`/api/v1/board/file/${fileId}`);
    // console.log("data>>>>>>", response.data);
    return response.data.response;
  },
};