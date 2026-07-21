import { useState } from "react"
import styles from "./Login.module.css"

export default function Login(){
    // 아이디, 비밀번호 저장살 상태
    // userid: 현재 저장된 값, setUserid: userid 값 변경하는 함수
    const [userid, setUserid] = useState("")
    const [userpw, setUserpw] = useState("")

    // 로그인 버튼 누르면 실행될 함수
    // async: 서버를 기다려야하니까
    const handleSubmit = async (e) => {
        e.preventDefault() // form 기본 새로고침 막음: React는 화면 새로고침하지않고 동작

        try{
            // 이게 있어야 React에서 fetch()를 통해 Node로 요청감
            const response = await 
                fetch("http://localhost:3000/auth/login",{
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({
                        userid,
                        userpw
                    })
                }
            )

            const data = await response.json()
            console.log(data)
        }catch (error){
            console.log(error)
        }
    }

    // 화면그리기
    return(
        <section className={styles.container}>
            <form className={styles.loginForm} onSubmit={handleSubmit}>
                <h2 className={styles.inputGroup}>로그인</h2>

                <div className={styles.inputGroup}>
                    <label htmlFor="userid">아이디</label>
                    <input id="userid" type="text" placeholder="아이디를 입력하세요"
                        value={userid} // input과 state를 연결
                        // 입력할 때마다 userid 상태 변경
                        onChange={(e) => setUserid(e.target.value)}
                    />
                    {/* <p>현재 입력값 : {userid}</p> */}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="userpw">비밀번호</label>
                    <input id="userpw" type="password" placeholder="비밀번호를 입력하세요" value={userpw} onChange={(e) => setUserpw(e.target.value)}
                    />
                    {/* <p>현재 입력값 : {userpw}</p> */}
                </div>

                {/* type="submit" 이므로 form의 onSubmit 실행 */}

                {/* <button type="submit">로그인</button> */}
                <button className={styles.loginButton} type="submit">로그인</button>
            </form>
        </section>
    )
}