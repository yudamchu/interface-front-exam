import React, { useEffect, useRef, useState } from 'react';
import '../../assets/css/boardDetail.css'
import { RiDeleteBin5Line } from "react-icons/ri";
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { boardAPI } from '../../service/boardService';
import { useNavigate, useParams } from 'react-router';
import { useBoard } from '../../hooks/useBoard';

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

function BoardDetail(props) {

    const {register, handleSubmit, formState: { errors },reset, setValue} = 
            useForm({ resolver: yupResolver(schema)});

    const {noticeId} = useParams();
    const isFile = useRef();
    const queryClient = useQueryClient();
    const {deleteFileMutation, updateBoardMutation, deleteBoardMutation} = useBoard();
    const navigate  = useNavigate();

    //게시글 내용 가져오기
    const {data, isLoading, error} = useQuery({
        queryKey : ['board', noticeId],
        queryFn : ()=> boardAPI.get(noticeId),
    });

    useEffect(()=>{
        if(data){
            console.log(data);
            reset({
                title: data.title,
                contents: data.contents,

            })
            isFile.current = data.fileList && data.fileList.length > 0; 
        }
    },[data, reset])


     const goList = () =>{
            navigate('/board');
        }


     const deleteFile = async(fileId) =>{
        if(confirm('파일이 실제로 삭제됩니다. 진행하시겠습니까?')){
            
            try{
                const result = await deleteFileMutation.mutateAsync(fileId);

                console.log(result);

                //게시글 보기 정보 캐쉬를 초기화
                queryClient.invalidateQueries({queryKey: ['board', noticeId]})
            }catch(error){
                alert(error);
            }
            
        }
    }
    const updateBoard = async (frmData) => {
        const formData = new FormData();


        formData.append("noticeId", data.noticeId);
        formData.append("title", frmData.title);
        formData.append("contents", frmData.contents);

        if (frmData.file.length > 0 ) {
            if(isFile.current){

                if(!confirm('파일을 등록하면 기존파일이 삭제됩니다. 진행합니까?')){
                setValue('file', '');
                return false;
                }
            }
            
            formData.append("file", frmData.file[0]);
        }   

    try {
      const result = await updateBoardMutation.mutateAsync(formData);
      if (result.resultCode === 200) {
        alert("게시글이 수정되었습니다.");
        // 게시글 보기 정보 캐시를 초기화
        queryClient.invalidateQueries({ queryKey: ["board", noticeId] });
        navigate("/board");
      } else {
        alert("게시글 수정이 실패했습니다.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const goDelete = async() =>{
    if(confirm('정말 삭제하시겠습니까?')){
        try{
            const result = await deleteBoardMutation.mutateAsync(noticeId);
            if (result.resultCode === 200) {
                alert("게시글이 삭제되었습니다.");
                navigate("/board");

            }else{
                alert("게시글 삭제가 실패했습니다.");
            }
        }catch(error){
            console.log()
        }
    }
  }

    return (
        <>
           <main className='container'>
                <header>
                    <h2>게시글 보기</h2>
                </header>
                <section className='contents-detail'>
                   <form onSubmit={handleSubmit(updateBoard)}>
                    <div className='sch'>
                        <button type='submit'
                            className='btn btn-outline-primary'>수정</button>
                        <button type='button'
                            className='btn btn-outline-secondary' onClick={goList}>목록</button>
                         <button type='button'
                            className='btn btn-outline-danger' onClick={goDelete}>삭제</button>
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
                        <div className='row mb-3'>
                            <label className='col-2'>글쓴이</label>
                            <div className='col-4'>
                                <p>{data?.writer}</p>
                            </div>
                            <label className='col-2'>조회수</label>
                            <div className='col-4'>
                                <p>{data?.viewCount}</p>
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
                                <ul className='file-list'>
                                    {
                                        data?.fileList?.map(file =>(
                                            <li key={file.brdId}>
                                                {file.fileName} <a href='#' 
                                                    onClick={()=>deleteFile(file.fileId)}><RiDeleteBin5Line /></a>
                                            </li>
                                        ))
                                    }
                                </ul>
                                {
                                errors.file && <p className='error'>{errors.file.message}</p>
                                }
                            </div>
                        </div>
                    </div>
                </form>
                </section>
            </main> 
        </>
    );
}

export default BoardDetail;