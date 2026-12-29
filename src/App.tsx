import { useEffect, useState, type ReactNode } from 'react';
import { ChevronDown, Clock, Instagram, MapPin, Menu, Phone, X } from 'lucide-react';
import { duvidas, loja, motivos, passos, servicos, whatsapp } from './dados';
import portaAlta from './assets/porta-alta.webp';
import boxAlta from './assets/box-alta.webp';

const menu = [
  { href: '#servicos', texto: 'Serviços' },
  { href: '#como-funciona', texto: 'Como funciona' },
  { href: '#duvidas', texto: 'Dúvidas' },
  { href: '#contato', texto: 'Contato' },
];

function IconeWhats({ tamanho = 20 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// Todo botão de WhatsApp abre em nova aba, para a etiqueta de conversão ter tempo de registrar o clique.
function BotaoWhats({ pedido, className = '', children }: { pedido?: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={whatsapp(pedido)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whats font-bold text-navy transition-colors hover:bg-whats-dark ${className}`}
    >
      {children}
    </a>
  );
}

function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-2 sm:gap-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xl font-black italic tracking-tighter sm:h-12 sm:w-12 sm:text-2xl">
        <span className="text-navy">D</span>
        <span className="text-decor-red">V</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-base font-black tracking-tight min-[360px]:text-lg sm:text-xl ${claro ? 'text-white' : 'text-navy'}`}>DECORJAN</span>
        <span className={`text-xs font-bold tracking-widest ${claro ? 'text-white' : 'text-decor-red'}`}>VIDRAÇARIA</span>
      </span>
    </span>
  );
}

function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto flex items-center justify-between gap-2 px-3 py-3 min-[360px]:px-4 sm:px-6">
        <a href="#home"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {menu.map((m) => (
            <a key={m.href} href={m.href} className="font-medium text-navy hover:text-decor-red">{m.texto}</a>
          ))}
          <a href={loja.fixoLink} className="flex items-center gap-2 font-medium text-navy hover:text-decor-red">
            <Phone size={18} aria-hidden="true" /> {loja.fixoNumero}
          </a>
          <BotaoWhats className="px-6 py-2.5"><IconeWhats tamanho={18} /> Pedir orçamento</BotaoWhats>
        </nav>
        <div className="flex items-center gap-1 lg:hidden">
          <BotaoWhats className="min-h-11 px-3 text-sm min-[360px]:px-4">Orçamento</BotaoWhats>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-navy"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto(!aberto)}
          >
            {aberto ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {aberto && (
        <nav id="menu-celular" aria-label="Menu do celular" className="absolute left-0 top-full w-full bg-white px-6 pb-6 pt-2 shadow-xl lg:hidden">
          {menu.map((m) => (
            <a key={m.href} href={m.href} onClick={() => setAberto(false)} className="block border-b border-slate-200 py-3 text-lg font-semibold text-navy">
              {m.texto}
            </a>
          ))}
          <a href={loja.fixoLink} className="flex items-center gap-2 py-3 text-lg font-semibold text-navy">
            <Phone size={20} aria-hidden="true" /> Ligar: {loja.fixoNumero}
          </a>
        </nav>
      )}
    </header>
  );
}

function Abertura() {
  return (
    <section id="home" className="bg-navy text-white">
      <div className="container mx-auto grid items-center gap-8 px-5 py-8 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-10">
        <div>
          <p className="mb-4 inline-block rounded-full bg-decor-red px-4 py-1 text-sm font-bold">Vidraçaria em Janaúba-MG</p>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-balance lg:text-5xl">Box, blindex e sacada sob medida em Janaúba</h1>
          <p className="mb-6 max-w-xl text-lg leading-relaxed text-slate-100">
            A Decorjan tem mais de 30 anos de experiência e atende a cidade, a zona rural e a região. Mande uma foto do local e peça seu orçamento.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <BotaoWhats className="min-h-14 px-2 text-base min-[360px]:px-4 min-[360px]:text-lg sm:px-6"><IconeWhats tamanho={24} /> Pedir orçamento no WhatsApp</BotaoWhats>
            <a href="#servicos" className="inline-flex min-h-11 items-center justify-center px-4 font-semibold underline underline-offset-4 hover:no-underline">Ver serviços</a>
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-100 sm:justify-start">
            <Clock size={16} aria-hidden="true" className="shrink-0" /> Seg. a sex., {loja.semana}. Sáb., {loja.sabado}.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <img src={boxAlta} width={720} height={864} alt="Box de vidro transparente em banheiro" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          <img src={portaAlta} width={720} height={864} alt="Porta de vidro de correr em área externa" className="aspect-[4/5] w-full rounded-2xl object-cover lg:mt-8" />
        </div>
      </div>
    </section>
  );
}

function Servicos() {
  return (
    <section id="servicos" className="bg-slate-50 py-14 lg:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        <h2 className="mb-3 text-3xl font-bold text-navy text-balance lg:text-4xl">O que a Decorjan instala em Janaúba e região</h2>
        <p className="mb-8 max-w-2xl text-lg text-slate-700">Escolha o serviço e o WhatsApp abre com o pedido já escrito.</p>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {servicos.map((s) => (
            <li key={s.id} id={s.id} className="grid grid-cols-[5.5rem_1fr] min-[360px]:grid-cols-[7.5rem_1fr] overflow-hidden rounded-2xl bg-white shadow-md md:flex md:flex-col">
              <img
                src={s.img[0]}
                srcSet={`${s.img[0]} 400w, ${s.img[1]} 800w`}
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 240px"
                alt={s.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover md:h-60 ${s.id === 'espelhos' ? 'object-top' : ''}`}
              />
              <div className="flex flex-1 flex-col p-4 md:p-6">
                <h3 className="mb-1 text-lg font-bold text-navy md:text-xl">{s.titulo}</h3>
                <p className="mb-3 text-[0.95rem] leading-snug text-slate-700 md:mb-5 md:text-base">{s.texto}</p>
                <BotaoWhats pedido={s.pedido} className="mt-auto min-h-11 self-start px-3 text-sm min-[360px]:px-4 md:text-base">
                  <IconeWhats tamanho={18} /> {s.botao}
                </BotaoWhats>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-white py-14 lg:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        <h2 className="mb-8 text-3xl font-bold text-navy lg:text-4xl">Como funciona</h2>
        <ol className="grid gap-6 md:grid-cols-3 md:gap-10">
          {passos.map((p, i) => (
            <li key={p.titulo} className="flex gap-4 md:block">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-lg font-bold text-white md:mb-4">{i + 1}</span>
              <div>
                <h3 className="mb-1 text-xl font-bold text-navy">{p.titulo}</h3>
                <p className="text-slate-700">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <h2 className="mb-8 mt-14 text-3xl font-bold text-navy lg:mt-20 lg:text-4xl">Por que a Decorjan</h2>
        <ul className="grid gap-6 md:grid-cols-2 md:gap-x-12">
          {motivos.map((m) => (
            <li key={m.titulo} className="border-l-4 border-decor-red pl-4">
              <h3 className="mb-1 text-xl font-bold text-navy">{m.titulo}</h3>
              <p className="text-slate-700">{m.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Duvidas() {
  return (
    <section id="duvidas" className="bg-slate-50 py-14 lg:py-20">
      <div className="container mx-auto max-w-4xl px-5 sm:px-6">
        <h2 className="mb-6 text-3xl font-bold text-navy lg:text-4xl">Dúvidas frequentes</h2>
        {duvidas.map((d) => (
          <details key={d.p} className="group border-b border-slate-300">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
              {d.p}
              <ChevronDown size={22} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-5 text-slate-700">{d.r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contato() {
  return (
    <section id="contato" className="bg-navy py-14 text-white lg:py-20">
      <div className="container mx-auto grid gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-balance lg:text-5xl">Peça seu orçamento</h2>
          <p className="mb-6 text-lg text-slate-100">Mande uma foto do local e diga o que você precisa. A equipe da loja continua o atendimento pelo WhatsApp.</p>
          <BotaoWhats className="min-h-14 w-full px-2 text-base min-[360px]:px-4 min-[360px]:text-lg sm:w-auto sm:px-6"><IconeWhats tamanho={24} /> Pedir orçamento no WhatsApp</BotaoWhats>
        </div>
        <ul className="space-y-5 text-lg">
          <li className="flex gap-3">
            <MapPin aria-hidden="true" className="mt-1 shrink-0" />
            <div>
              <h3 className="font-bold">Loja</h3>
              <p className="text-slate-100">
                {loja.rua}<br />{loja.bairro}<br />
                <a href={loja.mapa} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-semibold text-white underline underline-offset-4">Ver no mapa</a>
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <Phone aria-hidden="true" className="mt-1 shrink-0" />
            <div>
              <h3 className="font-bold">Telefone fixo</h3>
              <p><a href={loja.fixoLink} className="inline-block py-1 underline underline-offset-4">{loja.fixoNumero}</a></p>
            </div>
          </li>
          <li className="flex gap-3">
            <Clock aria-hidden="true" className="mt-1 shrink-0" />
            <div>
              <h3 className="font-bold">Horário</h3>
              <p className="text-slate-100">Segunda a sexta, {loja.semana}<br />Sábado, {loja.sabado}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="bg-slate-900 pb-28 pt-10 text-slate-200 lg:pb-10">
      <div className="container mx-auto flex flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Logo claro />
        <ul className="flex flex-wrap gap-x-6">
          <li><a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white"><IconeWhats /> {loja.whatsappNumero}</a></li>
          <li><a href={loja.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-white"><Instagram size={20} aria-hidden="true" /> @decorjanvidracaria</a></li>
          <li><a href="/privacidade.html" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">Política de privacidade</a></li>
        </ul>
      </div>
      <p className="container mx-auto mt-6 px-5 text-sm text-slate-300 sm:px-6">© {new Date().getFullYear()} Decorjan Vidraçaria. {loja.rua}, {loja.bairro}.</p>
    </footer>
  );
}

function AtalhosFixos() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 450);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);
  if (!visivel) return null;
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        <BotaoWhats className="min-h-12 flex-1 px-3"><IconeWhats /> Pedir orçamento</BotaoWhats>
        <a href={loja.fixoLink} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-navy px-4 font-bold text-navy">
          <Phone size={18} aria-hidden="true" /> Ligar
        </a>
      </div>
      <div className="fixed bottom-8 right-8 z-40 hidden lg:block">
        <BotaoWhats className="px-6 py-4 shadow-xl"><IconeWhats tamanho={24} /> Pedir orçamento</BotaoWhats>
      </div>
    </>
  );
}

export default function App() {
  // O conteúdo é montado pelo React, então a âncora do endereço (ex.: /#box) precisa ser resolvida depois.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Cabecalho />
      <main>
        <Abertura />
        <Servicos />
        <ComoFunciona />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <AtalhosFixos />
    </div>
  );
}
