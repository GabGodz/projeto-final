import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sobre-cnv',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sobre-cnv-container">
      <div class="container">
        <div class="header-section text-center mb-5">
          <h1 class="display-4 fw-bold mb-4">
            <i class="fas fa-comments me-3"></i>
            Sobre CNV
          </h1>
          <p class="lead">
            Comunicação Não-Violenta: Transformando relacionamentos através da empatia e compreensão
          </p>
        </div>

        <div class="row mb-5">
          <div class="col-lg-8 mx-auto">
            <div class="info-card">
              <h2 class="section-title">
                <i class="fas fa-lightbulb me-2"></i>
                O que é CNV?
              </h2>
              <p class="mb-4">
                A Comunicação Não-Violenta (CNV) é uma abordagem desenvolvida por Marshall Rosenberg que nos ensina a nos comunicarmos de forma mais empática e eficaz. É uma linguagem do coração que nos conecta com nossa humanidade compartilhada.
              </p>
              
              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="topic-card">
                    <i class="fas fa-eye topic-icon"></i>
                    <h4>Observação</h4>
                    <p>Observar sem avaliar, descrevendo fatos sem julgamentos ou interpretações.</p>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="topic-card">
                    <i class="fas fa-heart topic-icon"></i>
                    <h4>Sentimentos</h4>
                    <p>Identificar e expressar nossos sentimentos de forma clara e autêntica.</p>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="topic-card">
                    <i class="fas fa-star topic-icon"></i>
                    <h4>Necessidades</h4>
                    <p>Reconhecer as necessidades humanas universais por trás dos sentimentos.</p>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="topic-card">
                    <i class="fas fa-hands-helping topic-icon"></i>
                    <h4>Pedidos</h4>
                    <p>Fazer pedidos específicos e realizáveis para satisfazer nossas necessidades.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="carousel-section mb-5">
          <h2 class="section-title text-center mb-4">
            <i class="fas fa-chart-line me-2"></i>
            Principais Melhorias que a CNV Traz
          </h2>
          
          <div id="cnvCarousel" class="carousel slide" data-bs-ride="carousel">
            <div class="carousel-indicators">
              <button type="button" data-bs-target="#cnvCarousel" data-bs-slide-to="0" class="active"></button>
              <button type="button" data-bs-target="#cnvCarousel" data-bs-slide-to="1"></button>
              <button type="button" data-bs-target="#cnvCarousel" data-bs-slide-to="2"></button>
              <button type="button" data-bs-target="#cnvCarousel" data-bs-slide-to="3"></button>
              <button type="button" data-bs-target="#cnvCarousel" data-bs-slide-to="4"></button>
            </div>
            
            <div class="carousel-inner">
              <div class="carousel-item active">
                <div class="carousel-card">
                  <div class="carousel-icon">
                    <i class="fas fa-users"></i>
                  </div>
                  <h3>Relacionamentos Mais Profundos</h3>
                  <p>A CNV fortalece conexões interpessoais através da escuta empática e expressão autêntica, criando vínculos mais genuínos e duradouros.</p>
                </div>
              </div>
              
              <div class="carousel-item">
                <div class="carousel-card">
                  <div class="carousel-icon">
                    <i class="fas fa-handshake"></i>
                  </div>
                  <h3>Resolução de Conflitos</h3>
                  <p>Transforma conflitos em oportunidades de crescimento, promovendo soluções colaborativas que atendem às necessidades de todos os envolvidos.</p>
                </div>
              </div>
              
              <div class="carousel-item">
                <div class="carousel-card">
                  <div class="carousel-icon">
                    <i class="fas fa-brain"></i>
                  </div>
                  <h3>Autoconhecimento</h3>
                  <p>Desenvolve maior consciência sobre nossos próprios sentimentos e necessidades, promovendo crescimento pessoal e inteligência emocional.</p>
                </div>
              </div>
              
              <div class="carousel-item">
                <div class="carousel-card">
                  <div class="carousel-icon">
                    <i class="fas fa-building"></i>
                  </div>
                  <h3>Ambiente de Trabalho Saudável</h3>
                  <p>Melhora a comunicação organizacional, reduz tensões e aumenta a produtividade através de um ambiente mais colaborativo e respeitoso.</p>
                </div>
              </div>
              
              <div class="carousel-item">
                <div class="carousel-card">
                  <div class="carousel-icon">
                    <i class="fas fa-dove"></i>
                  </div>
                  <h3>Paz Interior</h3>
                  <p>Promove maior equilíbrio emocional e reduz o estresse, contribuindo para uma vida mais harmoniosa e satisfatória.</p>
                </div>
              </div>
            </div>
            
            <button class="carousel-control-prev" type="button" data-bs-target="#cnvCarousel" data-bs-slide="prev">
              <span class="carousel-control-prev-icon"></span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#cnvCarousel" data-bs-slide="next">
              <span class="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>

        <div class="cta-section text-center">
          <div class="cta-card">
            <h3 class="mb-3">
              <i class="fas fa-rocket me-2"></i>
              Pronto para Transformar sua Comunicação?
            </h3>
            <p class="mb-4">Comece sua jornada de aprendizado em CNV com nossa plataforma interativa.</p>
            <a routerLink="/register" class="btn btn-primary btn-lg">
              <i class="fas fa-play me-2"></i>
              Começar Agora
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .sobre-cnv-container {
      min-height: 100vh;
      background: #111526;
      padding: 100px 0 50px;
      color: #fff;
    }
    
    .header-section h1 {
      background: linear-gradient(45deg, #00d4ff, #0099cc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .section-title {
      color: #00d4ff;
      font-size: 2rem;
      margin-bottom: 30px;
    }
    
    .info-card {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      padding: 40px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
    }
    
    .topic-card {
      background: rgba(0, 212, 255, 0.1);
      border-radius: 15px;
      padding: 25px;
      text-align: center;
      border: 1px solid rgba(0, 212, 255, 0.2);
      transition: all 0.3s ease;
      height: 100%;
    }
    
    .topic-card:hover {
      transform: translateY(-5px);
      background: rgba(0, 212, 255, 0.15);
      border-color: rgba(0, 212, 255, 0.4);
    }
    
    .topic-icon {
      font-size: 2.5rem;
      color: #00d4ff;
      margin-bottom: 15px;
    }
    
    .topic-card h4 {
      color: #00d4ff;
      margin-bottom: 15px;
    }
    
    .carousel-section {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .carousel-card {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      padding: 60px 40px;
      text-align: center;
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      margin: 20px;
    }
    
    .carousel-icon {
      width: 100px;
      height: 100px;
      background: linear-gradient(45deg, #00d4ff, #0099cc);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 30px;
    }
    
    .carousel-icon i {
      font-size: 3rem;
      color: white;
    }
    
    .carousel-card h3 {
      color: #00d4ff;
      margin-bottom: 20px;
      font-size: 1.8rem;
    }
    
    .carousel-card p {
      font-size: 1.1rem;
      line-height: 1.6;
      opacity: 0.9;
    }
    
    .carousel-control-prev,
    .carousel-control-next {
      width: 50px;
      height: 50px;
      background: rgba(0, 212, 255, 0.2);
      border-radius: 50%;
      top: 50%;
      transform: translateY(-50%);
    }
    
    .carousel-control-prev {
      left: -70px;
    }
    
    .carousel-control-next {
      right: -70px;
    }
    
    .carousel-indicators {
      bottom: -50px;
    }
    
    .carousel-indicators button {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(0, 212, 255, 0.5);
      border: none;
    }
    
    .carousel-indicators button.active {
      background: #00d4ff;
    }
    
    .cta-section {
      margin-top: 80px;
    }
    
    .cta-card {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      padding: 50px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      max-width: 600px;
      margin: 0 auto;
    }
    
    .cta-card h3 {
      color: #00d4ff;
      font-size: 2rem;
    }
    
    .btn-primary {
      background: linear-gradient(45deg, #00d4ff, #0099cc);
      border: none;
      border-radius: 50px;
      padding: 15px 40px;
      font-size: 1.1rem;
      font-weight: 600;
      transition: all 0.3s ease;
    }
    
    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
    }
    
    @media (max-width: 768px) {
      .sobre-cnv-container {
        padding: 80px 0 30px;
      }
      
      .info-card {
        padding: 30px 20px;
      }
      
      .carousel-card {
        padding: 40px 20px;
        margin: 10px;
      }
      
      .carousel-control-prev,
      .carousel-control-next {
        display: none;
      }
      
      .cta-card {
        padding: 30px 20px;
      }
      
      .section-title {
        font-size: 1.5rem;
      }
    }
  `]
})
export class SobreCnvComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}