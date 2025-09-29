import axios from 'axios';
import { authStore } from '../store/authStore';

    const api = axios.create({
        headers: {
            'Content-Type': 'application/json'
        }
    })

    //리퀘스트 전에 인증토큰 있으면 헤더에 추가
    api.interceptors.request.use(
        (config)=>{

        //zustand를 호출할때 컴포넌트가 아닌 곳에서는 getState()로 호출
        //컴포넌트에서는 authStore()로 가져오지만, 
        //여기서는 컴포넌트가 아니기 때문에 getState()로 함수든 변수든 가져옴
            const token = authStore.getState().token; 
            if(token){
                config.headers.Authorization= `Bearer ${token}`
            }

            return config;
        },
        (error) =>{
            return Promise.reject(error);//호출한 곳에 에러 던진다.
        }
    )

export default api;