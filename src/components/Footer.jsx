import React from 'react'

const rightText=[
    {
        title :"YOUTUBE",
        desc:"유튜브에 오시면 더 많은 강의를 볼 수 있습니다.",
        url:"/",
    },
    {
        title :"1차 개인 포트폴리오",
        desc:"내가 처음으로 만든 웹페이지를 만나 볼 수 있습니다..",
        url:"/",
    },
    {
        title :"1차 팀프로젝트",
        desc:"우리 팀이 얼마나 열심히 했는지 볼 수 있어요.",
        url:"/",
    },
    {
        title :"2차 팀프로젝트",
        desc:"새로운 팀과의 상호간의 작품을 감상하세요.",
        url:"/",
    },
    {
        title :"AI를 이용한 웹페이지",
        desc:"AI의 능력을 한껏 발휘해보았습니다.",
        url:"/",
    },
    {
        title :"REACT",
        desc:"react를 이용한 웹페이지를 볼 수 있습니다.",
        url:"/",
    },
    {
        title :"VUE",
        url:"/",
    },
    {
        title :"NEXT",
        url:"/",
    },
]

const Footer = () => {
    return (
        <footer id='footer' role='contentinfo'>
            <div className="footer_inner">
                <div className="footer_text">
                    <span>DANBI</span>
                    <span>010-5795-5937</span>
                </div>
                <div className="footer_info">
                    <div className="left">
                        <div className="title">
                            <a href="/">sign up</a>
                        </div>
                        <p className='desc'>
                            회원가입을 하시면 댓글과게시판 기능을 이용할 수 있습니다.
                        </p>
                    </div>
                    <div className="right">
                        <h3>sosial</h3>
                        <ul>
                            {rightText.map((info,key)=>(
                                <li key={key}><a href={info.url}>{info.title}</a></li>
                            ))}
                            
                        </ul>
                    </div>
                </div>
                <div className="footer_bottom">
                    2026 danbe593732 <br />
                    비상업용이며 포트폴리오로 제작하였습니다.
                </div>
            </div>
        </footer>
    )
}

export default Footer
