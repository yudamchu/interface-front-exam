import '../../assets/css/boardDetail.css'
import { RiDeleteBin5Line } from "react-icons/ri";
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { boardAPI } from '../../service/boardService';
import { useNavigate, useParams } from 'react-router';
import { useBoard } from '../../hooks/useBoard';
import { authStore } from '../../store/authStore';

const schema = yup.object().shape({
  title: yup.string().required('제목을 입력하십시오'),
  contents: yup.string().required('내용을 입력하십시오'),
  file: yup
    .mixed()
    .nullable()
    .test('filesize', '파일은 2MB 이하여야 합니다.', (value) => {
      if (!value || value.length === 0) return true; // 파일 없으면 통과
      return value[0].size <= 2 * 1024 * 1024; // 2MB 제한
    }),
});

function BoardWrite(props) {

    const {register, handleSubmit, formState: { errors },reset, setValue} = 
            useForm({ resolver: yupResolver(schema)});


    const {createBoardMutation} = useBoard();
    const navigate  = useNavigate();



     const goList = () =>{
            navigate('/board');
        }


    const createBoard = async (data) => {
        const formData = new FormData();

        formData.append("title", data.title);
        formData.append("contents", data.contents);
        formData.append("writer", authStore.getState().userName);
        if (data.file.length > 0 ) {
            formData.append("file", data.file[0]);
            
        }

        try{
            const result = await createBoardMutation.mutateAsync(formData);
            if (result.resultCode === 200) {
                alert("게시글이 등록되었습니다.");
     
                navigate("/board");
            } else {
                alert("게시글 등록이 실패했습니다.");
            }
        }catch(error){
            console.log(error)
        }
    };



    return (
        <>
           <main className='container'>
                <header>
                    <h2>게시글 쓰기</h2>
                </header>
                <section className='contents-detail'>
                   <form onSubmit={handleSubmit(createBoard)}>
                    <div className='sch'>
                        <button type='submit'
                            className='btn btn-outline-primary'>등록</button>
                        <button type='button'
                            className='btn btn-outline-secondary' onClick={goList}>취소</button>
                    </div>
                    <div className='board'>
                       <div className='mb-3'>
                            <label htmlFor='title' className='form-label'>제목</label>
                            <input type='text' id='title' {...register('title')}
                                className='form-control'/>
                            {
                                errors.title && <p className='error'>{errors.title.message}</p>
                            }
                        </div>
                            <div className='mb-3'>
                                <label htmlFor='contents' className='form-label'>내용</label>
                                <textarea className='form-control text-contents'
                                {...register('contents')}/>
                                {
                                errors.contents && <p className='error'>{errors.contents.message}</p>
                                }
                            </div>
                            <div className='mb-3'>
                                <label className='form-label'>첨부파일</label>
                                <div>
                                    <input type='file' className='form-control' {...register('file')}/>
                                </div>
                                {
                                errors.file && <p className='error'>{errors.file.message}</p>
                                }
                            </div>
                        </div>
                </form>
                </section>
            </main> 
        </>
    );
}

export default BoardWrite;