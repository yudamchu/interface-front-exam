import api from "../api/axiosApi";

export const adminService = {
  // 회원 전체 조회
  getAll: async () => {
    const res = await api.get("/api/v1/admin/users"); 
    return res.data.content; // 백엔드 응답 구조 {status, response: {...}} 에 맞게 조정 가능
  },
};
