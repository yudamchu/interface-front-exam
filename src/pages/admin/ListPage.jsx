import React from "react";
import { useMember } from "../../hooks/useMember";
import '../../assets/css/listPage.css'

function MemberList() {
  const { memberQuery } = useMember();

  if (memberQuery.isLoading) return <p>로딩중...</p>;
  if (memberQuery.isError) return <p>에러 발생</p>;

  return (
    <div className="admin-container">
      <h2>회원 리스트</h2>
      <table className="admin-table">
        <colgroup>
          <col style={{ width: "10%" }} />
          <col style={{ width: "5%" }} />
          <col style={{ width: "5%" }} />
          <col style={{ width: "10%" }} />
          <col style={{ width: "10%" }} />
          <col style={{ width: "15%" }} />
          <col style={{ width: "15%" }} />
          <col style={{ width: "15%" }} />
          <col style={{ width: "5%" }} />
          <col style={{ width: "5%" }} />
        </colgroup>
        <thead className="theader">
          <tr>
            <th>아이디</th>
            <th>이름</th>
            <th>성별</th>
            <th>생년월일</th>
            <th>전화번호</th>
            <th>이메일</th>
            <th>생성일</th>
            <th>수정일</th>
            <th>사용여부</th>
            <th>삭제여부</th>
          </tr>
        </thead>
        <tbody id="userTbody">
          {memberQuery.data.map((user) => (
            <tr key={user.userId}>
              <td>{user.userId}</td>
              <td>{user.userName}</td>
              <td>{user.gender}</td>
              <td>{user.birth}</td>
              <td>{user.phone}</td>
              <td>{user.email}</td>
              <td>{user.createDate}</td>
              <td>{user.updateDate}</td>
              <td>{user.useYn}</td>
              <td>{user.delYn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MemberList;
