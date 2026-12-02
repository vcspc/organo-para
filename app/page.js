import Image from 'next/image'
import Script from 'next/script'
import { ArrowRight, Eye, HandHeart, Mail, Target } from 'lucide-react'
import { articles, email, instagram, products } from './content'
import { MobileMenu, Preview, QuoteForm } from './interactions'

const navigation = [
  ['Sobre nós', '#sobre'],
  ['O que fazemos', '#solucoes'],
  ['Blog', '#blog'],
  ['Fale com o time', '#contato'],
]

const principles = [
  { title: 'Nossa Missão', icon: Target, description: 'Transformar resíduos em recursos para uma agricultura mais sustentável.' },
  { title: 'Nossa Visão', icon: Eye, description: 'Contribuir para a regeneração dos solos e para o futuro da agricultura na Amazônia.' },
  { title: 'Nossos Valores', icon: HandHeart, description: 'Responsabilidade ambiental, compromisso com o campo e respeito à natureza.' },
]

const results = [
  ['148 mil t', 'Resíduos processados'],
  ['47 mil t', 'Fertilizante orgânico'],
  ['+6,8 mil ha', 'Áreas impactadas'],
]

const cardSizes = '(max-width: 600px) 90vw, (max-width: 1350px) 30vw, 400px'

function Brand() {
  return (
    <a className="brand" href="#inicio">
      <Image src="/media/marca.webp" alt="Organo Pará Fertilizantes" width={256} height={70} unoptimized />
    </a>
  )
}

function CardPhoto({ image, alt }) {
  return <Image className="card-photo" src={`/media/${image}.webp`} alt={alt} width={316} height={190} sizes={cardSizes} />
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <div id="inicio" className="hero forest">
        <header className="site-header container">
          <Brand />
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="button header-quote" href="#cotacao">Solicite uma Cotação</a>
          <MobileMenu links={[...navigation, ['Solicite uma Cotação', '#cotacao']]} />
        </header>
        <section className="container hero-content" id="conteudo" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="hero-copy">
            <h1 id="hero-title">A força da<br /> Amazônia.<br className="sentence-break" /> O futuro da<br /> sua terra.</h1>
            <p>Transformamos resíduos agroindustriais em fertilizante orgânico para regenerar o solo amazônico.</p>
          </div>
          <iframe
            className="facility"
            src="https://drive.google.com/file/d/180i5pnHCW7HG63pmx-DqisuyBCOIaVk6/preview"
            title="Vídeo da Organo Pará no Google Drive"
            allowFullScreen
          />
          <div className="hero-actions">
            <a className="button" href="#contato">Fale com nosso time</a>
            <a className="button" href="#cotacao">Solicite uma Cotação</a>
          </div>
        </section>
        <div className="container results">
          <h2>Resultados 2022–2023</h2>
          <dl>{results.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}</dl>
        </div>
      </div>
      <main>
        <section id="sobre" className="section light with-leaves" aria-labelledby="about-title">
          <div className="container">
            <h2 id="about-title">Sobre Nós, Missão,<br /> Visão e Valores</h2>
            <p className="section-intro">A Organo Pará transforma resíduos da agroindústria da palma em fertilizante orgânico por meio da compostagem controlada. Assim, a matéria orgânica retorna ao solo e contribui para a agricultura na Amazônia.</p>
            <div id="missao" className="cards principles">
              {principles.map(({ title, icon: Icon, description }) => (
                <article key={title}>
                  <Icon size={52} strokeWidth={1.45} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="solucoes" className="section forest curved" aria-labelledby="solutions-title">
          <div className="container">
            <h2 id="solutions-title">O Que Fazemos</h2>
            <p className="solutions-line">Transformar. Regenerar. Cultivar.</p>
            <div className="cards product-cards">
              {products.map(({ id, title, image, alt, description }) => (
                <article className="photo-card" key={id} id={id}>
                  <CardPhoto image={image} alt={alt} />
                  <div className="card-copy"><h3>{title}</h3><p>{description}</p><span className="orange-line" aria-hidden="true" /></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="blog" className="section light with-leaves" aria-labelledby="blog-title">
          <div className="container">
            <header className="center section-heading">
              <p className="blog-label">Nosso Blog</p>
              <h2 id="blog-title">Notícias &amp; Conhecimento</h2>
              <p className="section-intro">Acompanhe as novidades e dicas de agricultura sustentável</p>
            </header>
            <div className="cards blog-cards">
              {articles.map(({ title, image, alt, description, body }) => (
                <article key={title}>
                  <Preview className="photo-card article-trigger" title={title} label={`Ler: ${title}`}>
                    <>
                      <CardPhoto image={image} alt={alt} />
                      <span className="card-copy">
                        <span className="article-title">{title}</span>
                        <span>{description}</span>
                        <span className="orange-line" aria-hidden="true" />
                      </span>
                    </>
                    <>
                      <CardPhoto image={image} alt={alt} />
                      <h2>{title}</h2>
                      {body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                    </>
                  </Preview>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section forest curved social" aria-labelledby="social-title">
          <div className="container">
            <header className="center section-heading social-heading">
              <span className="instagram-mark camera-icon" aria-hidden="true" />
              <h2 id="social-title">Instagram</h2>
              <p className="section-intro">Acompanhe nosso dia a dia no <a href={instagram}>@somosorganopara</a></p>
            </header>
            <div className="elfsight-app-7bb78a93-742f-4b28-8ef8-1e6d3a04a17a" data-elfsight-app-lazy="" />
            <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
          </div>
        </section>
        <section id="contato" className="section forest contact curved" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div>
              <h2 id="contact-title">Pronto para cultivar<br /> um novo ciclo?</h2>
              <p className="section-intro">Converse com nossa equipe e conheça a solução para sua demanda.</p>
              <a className="button" href={`mailto:${email}`}>Fale com nosso time</a>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <footer className="site-footer forest">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Brand />
              <p>Solo rico.<br /> Natureza viva.</p>
            </div>
            <nav aria-label="A empresa">
              <h2>A empresa</h2>
              <a href="#blog">Blog</a><a href="#sobre">Sobre nós</a><a href="#missao">Missão, Visão e Valores</a><a href="#contato">Contato</a>
            </nav>
            <nav aria-label="Soluções">
              <h2>Soluções</h2>
              {products.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            </nav>
            <div className="footer-contact">
              <h2>Contato</h2>
              <a href={`mailto:${email}`}><Mail size={19} />{email}</a>
              <a href={instagram}><span className="camera-icon" aria-hidden="true" />@somosorganopara</a>
              <a className="footer-quote" href="#cotacao">Solicite uma cotação <ArrowRight size={16} /></a>
            </div>
          </div>
          <p className="copyright">© 2025 Organo Pará. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  )
}
