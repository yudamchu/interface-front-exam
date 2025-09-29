import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLogin } from '../../hooks/useLogin';

    const schema = yup.object().shape({
        username: yup.string().required('아이디를 입력하십시오'),
        password: yup.string().required('패스워드를 입력하십시오.'),
    });

function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema) });

    const loginMutation = useLogin();

    const goLogin = async (data) => {
        console.log(data);
        //함수 실행
        try{
          //mutateAsync를 실행하면  mustationFn 실행 => onSuccess또는 onError 실행 (이과정까지가 promise-mutation은 promise 내장)=> 호출(then)
           await loginMutation.mutateAsync(data);

        }catch(error){
            console.log(error.response)
            if(error.status === 401){
                alert('아이디 또는 패스워드가 일치하지 않습니다.');
            }else if(error.status === 400){
                alert('입력한 정보가 잘못되었습니다.');
            }else{
                alert('처리중 오류가 발생하였습니다. 다시 시도해주세요.');
            }
        }
    };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="w-25 border p-4 rounded">
        <h1 className="text-center mb-4">Login</h1>
        <form onSubmit={handleSubmit(goLogin)}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              아이디
            </label>
            <input
              type="text"
              className={`form-control ${errors.username ? 'is-invalid' : ''}`}
              id="username"
              {...register('username')}
            />
            {errors.username && (
              <div className="invalid-feedback">{errors.username.message}</div>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              패스워드
            </label>
            <input
              type="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              id="password"
              {...register('password')}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password.message}</div>
            )}
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-primary me-2">
              로그인
            </button>
            <button type="button" className="btn btn-secondary">
              회원가입
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
