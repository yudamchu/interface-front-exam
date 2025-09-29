
import api from '../api/axiosApi';
import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import { authStore } from '../store/authStore'; 
import { set } from 'react-hook-form';
import { useNavigate } from 'react-router';

export const useLogin = () => {
  const { setLogin } = authStore();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (credentials) => {
      try {
        const response = await api.post(
          "/api/v1/login",
          new URLSearchParams({
            username: credentials.username,
            password: credentials.password,
          }),
          { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );
        return response.data;
      } catch (error) {
        throw error.response?.data || error;
      }
    },
    onSuccess: (data) => {
        console.log("로그인 성공 raw data:", data);
        console.log("로그인 content:", data.content);

        // 확인: 토큰이 여기 들어있어야 한다.
        console.log("토큰 확인:", data.content.token);

        // setLogin 호출
        setLogin({
            token: data.content.token,
            userId: data.content.userId,
            userName: data.content.userName,
            userRole: data.content.userRole,
        });
        navigate("/board");
    },
    onError: (error) => {
      console.error("Login 실패", error);
    },
  });
};
