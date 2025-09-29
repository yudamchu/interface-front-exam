import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    open: true,
    port: 4000,
    //서버와의 통신을 위한 proxy 설정 
    // > 'http://localhost:4000/api/user'가 client, /api/v1/user 서버 요청
    // > /api/v1/user 서버 api로 시작 > proxy 작동 > 서버 주소의 api 지우고 타겟인 http://localhost:9090/api에 api를 땐 /v1/user붙임
    // > 최종 'http://localhost:9090/api/v1/user'
    //내부에 api로 시작하는 경로가 있으면 proxy를 실행하겠다.
    //proxy란 경로를 꺾어주는 것 (속이는 것)
    proxy:{
      '/api':{
        target: 'http://localhost:8080/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/,'')
      }
    }
  }
})
