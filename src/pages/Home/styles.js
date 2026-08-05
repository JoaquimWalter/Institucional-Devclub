import styled from "styled-components";
import "../../styles/Variables.css";

export const HeroTitle = styled.h1`
  font-size: 10rem;
  font-weight: 800;
  line-height: 1.1;
  color: white;
`;

export const Hero = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;

  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BackgroundMain = styled.div`
  position: absolute;
  inset: 0;

  z-index: 1;
`;

export const Content = styled.div`
  position: relative;
  z-index: 2;

  text-align: center;
  color: white;

  h1 {
    font-size: 5rem;
    margin-bottom: 20px;
  }

  p {
    font-size: 1.2rem;
  }
`;


export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background: var(--background-light);
  color: var(--text);
`;

export const Background = styled.div`
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    z-index: 0;
`
/* ================= HEADER ================= */

export const Header = styled.header`
  width: 100%;
  height: 80px;
  padding: 0 8%;
  background: var(--background);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;

  z-index: 5;

  .logo img {
    width: 180px;
  }

  nav ul {
    display: flex;
    gap: 2rem;
    list-style: none;
  }

  nav a {
    color: var(--text);
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
  }

  nav a:hover {
    color: var(--text-secondary);
  }
`;

/* ================= SEÇÕES ================= */

export const About = styled.section`
  padding: 100px 8%;
  text-align: center;
  

  h2 {
    font-size: 2.5rem;
    color: var(--primary);
    margin-bottom: 25px;
  }

  p {
    max-width: 800px;
    margin: auto;
    line-height: 1.8;
    font-size: 1.1rem;
  }
`;

export const Mission = styled.section`
  padding: 100px 8%;
  background: var(--background);
  text-align: center;
  h2 {
    color: var(--primary);
    font-size: 2.3rem;
  }
  h3 {
    margin-top: 20px;
    font-weight: 400;
    line-height: 1.8;
  }
`;

export const Highlights = styled.section`
  padding: 100px 8%;
  background: var(--background);
  text-align: center;

  h2 {
    margin-bottom: 20px;
    color: var(--primary);
    font-size: 2.3rem;
  }

  h3 {
    font-weight: 400;
    color: var(--text);
  }
`;

export const Gallery = styled.section`
  padding: 100px 8%;

  .container-info {
    max-width: 900px;
    margin: auto;
    text-align: center;

    h2 {
      font-size: 2.5rem;
      margin-bottom: 20px;
      color: var(--primary);
    }

    p {
      line-height: 1.8;
    }
  }
`;

export const Testimonials = styled.section`
  padding: 100px 8%;
  background: var(--background);
  text-align: center;

  h2 {
     font-size: 2.5rem;
      margin-bottom: 20px;
      color: var(--primary);
  }
`;

export const Location = styled.section`
  padding: 100px 8%;
  background: var(--background);
  text-align: center;

   h2 {
     font-size: 2.5rem;
      margin-bottom: 20px;
      color: var(--primary);
  }

  iframe {
    width: 100%;
    height: 450px;
    border: none;
    border-radius: 12px;
  }
`;

export const Contact = styled.section`
  padding: 100px 8%;
  text-align: center;

  h2 {
     font-size: 2.5rem;
      margin-bottom: 20px;
      color: var(--primary);
  }

  form {
    max-width: 650px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  input,
  textarea {
    padding: 15px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    font-size: 1rem;
  }

  button {
    padding: 15px;
    border: none;
    background: var(--primary);
    color: var(--text);
    border-radius: 8px;

    cursor: pointer;

    transition: 0.3s;
  }

  button:hover {
    background: var(--primary);
  }
`;

/* ================= FOOTER ================= */

export const Footer = styled.footer`
  background: var(--background);
  color: white;
  padding: 50px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 30px;
  z-index: 9;

  .img-footer img {
    width: 150px;
  }

  p {
    margin: 8px 0;
  }

  strong {
    color: #38bdf8;
  }
`;



/* ================= RESPONSIVO ================= */

export const Responsive = styled.div`
  @media (max-width: 768px) {
    ${Header} {
      flex-direction: column;
      height: auto;
      padding: 20px;
    }

    ${Header} nav ul {
      flex-direction: column;
      margin-top: 20px;
      text-align: center;
    }

    ${Content} {
      h1{
        font-size: 2rem;
      }
    }

    ${Footer} {
      flex-direction: column;
      text-align: center;
    }
  }
`;