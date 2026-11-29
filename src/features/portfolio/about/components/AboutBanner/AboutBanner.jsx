// 스타일
import { Button } from "@/components";
import { aboutBannerCss } from "./AboutBanner.styles";
import { theme } from "@/styles/theme";

const AboutBanner = () => {
  const email = import.meta.env.VITE_EMAIL;
  const githubUrl = import.meta.env.VITE_GITHUB_URL;

  return (
    <section css={aboutBannerCss} className="cursor-reactive is-white">
      <div className="content">
        <div className="title-box">
          <div className="title">
            FrontEnd
            <br />
            BackEnd
            <br />
            Operations
          </div>
          <div className="sub-title">
            저는 서비스의 기획부터 개발과 배포까지 이해하는
            <br />
            풀스택 개발자로 성장하는 것을 목표로 합니다.
            <br />
            프론트엔드와 백엔드, 클라우드와 배포 자동화를 꾸준히 공부하고 있습니다.
          </div>
        </div>
        <div className="button-box">
          <a href={`mailto:${email}`} className="cursor-reactive is-green">
            <Button buttonType="email" cssObj={{ border: `1px solid #fff`, borderRadius: "0px", color: theme.colors.darkBG, backgroundColor: "white" }}>
              Email
            </Button>
          </a>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            <Button buttonType="git" cssObj={{ border: `1px solid #fff`, borderRadius: "0px" }}>
              Github
            </Button>
          </a>
        </div>
      </div>
      <div className="bg"></div>
    </section>
  );
};
export default AboutBanner;
