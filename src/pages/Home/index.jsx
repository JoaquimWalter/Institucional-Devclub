import {
  Container,
  Header,
  About,
  Mission,
  Highlights,
  Gallery,
  Testimonials,
  Location,
  Contact,
  Footer,
  Background,
  BackgroundMain,
  Hero,
  Content,
  HeroTitle,

  Responsive,

} from "./styles";

import "../../styles/Variables.css";

import ShapeGrid from "../../components/ui/blocks/ShapeGrid";
import FloatingLines from "../../components/ui/line/FloatingLines";
import SplitText from "../../components/ui/text/SplitText";

const handleAnimationComplete = () => {

};

const Home = () => {
  return (

    <Container>
      <Background>
        <ShapeGrid
          speed={0.5}
          squareSize={40}
          direction='diagonal' // up, down, left, right, diagonal
          borderColor="#45287b"
          hoverFillColor='#0d169c87'
          shape='square' // square, hexagon, circle, triangle
          hoverTrailAmount={15} // number of trailing hovered shapes (0 = no trail)
          hoverColor="#5b509e"
          size={40}
          shape="square"
        />
      </Background>


      {/* Cabeçalho */}
      <Header>
        <div className="logo">
          <img src="" alt="Logo da Escola de Programação" />
        </div>

        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Sobre</a></li>
            <li><a href="#courses">Cursos</a></li>
            <li><a href="#testimonials">Depoimentos</a></li>
            <li><a href="#contact">Contato</a></li>
          </ul>
        </nav>
      </Header>

      {/* Sobre */}
      <Hero>
        <BackgroundMain>
          <FloatingLines enabledWaves="middle,top,bottom"
            // Array - specify line count per wave; Number - same count for all waves
            lineCount={20}
            // Array - specify line distance per wave; Number - same distance for all waves
            lineDistance={11}
            bendRadius={5.5}
            bendStrength={-0.5}
            interactive={false}
            parallax={true}
            animationSpeed={2.6}
            gradientStart="#2925b5"
            gradientMid="#6f6f6f"
            gradientEnd="#6a6a6a"
          />
        </BackgroundMain>

        <Content>


          <HeroTitle>
            <SplitText
              text="Cada Linha de Código é um Novo Feixe de Luz para o Futuro, DevClub"
              className="text-2xl font-semibold text-center"
              delay={50}
              duration={1.7}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
              onLetterAnimationComplete={handleAnimationComplete}
              showCallback
            />
          </HeroTitle>
          {/* <h1>Cada Linha de Código é um Novo Feixe de Luz para o Futuro.</h1> */}

          <p>
            Torne-se um desenvolvedor. Construa Soluções, Ilumine o Mundo com Tecnologia..
          </p>
        </Content>

      </Hero>




      <About>
        <h2>Sobre a Escola</h2>
        <p>
          Formamos novos desenvolvedores por meio de cursos práticos,
          projetos reais e acompanhamento de profissionais experientes.
        </p>
      </About>

      {/* Missão */}
      <Mission>
        <div>
          <h2>Nossa Missão</h2>
          <h3>Transformar pessoas em desenvolvedores preparados para o mercado.</h3>
        </div>
      </Mission>

      {/* Destaques */}
      <Highlights id="courses">
        <div>
          <h2>Nossos Cursos</h2>
          <h3>Front-end, Back-end, React, Node.js, JavaScript, Python e muito mais.</h3>
        </div>
      </Highlights>

      {/* Galeria */}
      <Gallery>
        <div className="container-info">
          <h2>Aprenda na Prática</h2>
          <p>
            Desenvolva projetos reais, monte seu portfólio e esteja preparado
            para conquistar sua primeira oportunidade como programador.
          </p>
        </div>
      </Gallery>

      {/* Depoimentos */}
      <Testimonials id="testimonials">
        <h2>O que nossos alunos dizem</h2>
        <p>
          "Os cursos mudaram minha carreira e hoje trabalho como desenvolvedor."
        </p>
      </Testimonials>

      {/* Localização */}
      <Location>
        <h2>Onde Estamos</h2>
        <p>Ensino presencial e online para todo o Brasil.</p>
      </Location>

      {/* Contato */}
      <Contact id="contact">
        <h2>Entre em Contato</h2>
        <p>Email: contato@escolaprogramacao.com</p>
        <p>WhatsApp: (00) 99999-9999</p>
      </Contact>

      {/* Rodapé */}
      <Footer>
        <div className="img-footer">
          <img src="" alt="Logo da Escola" />
        </div>

        <div>
          <p>© 2026 Escola de Programação. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por <strong>Joaquim Walter</strong>
          </p>
        </div>
      </Footer>
      <Responsive />
    </Container>
  )
}

export default Home