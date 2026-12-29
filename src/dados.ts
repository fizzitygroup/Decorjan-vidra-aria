import box400 from './assets/box-400.webp';
import box800 from './assets/box-800.webp';
import porta400 from './assets/porta-400.webp';
import porta800 from './assets/porta-800.webp';
import sacada400 from './assets/sacada-400.webp';
import sacada800 from './assets/sacada-800.webp';
import pvc400 from './assets/pvc-400.webp';
import pvc800 from './assets/pvc-800.webp';
import persiana400 from './assets/persiana-400.webp';
import persiana800 from './assets/persiana-800.webp';
import divisoria400 from './assets/divisoria-400.webp';
import divisoria800 from './assets/divisoria-800.webp';
import espelho400 from './assets/espelho-400.webp';
import espelho800 from './assets/espelho-800.webp';
import fachada400 from './assets/fachada-400.webp';
import fachada800 from './assets/fachada-800.webp';
import gc400 from './assets/gc-400.webp';
import gc800 from './assets/gc-800.webp';

// A conversão do Google Ads (GTM) dispara em cliques de links que contêm "wa.me".
// Se mudar o formato do link, ajuste também o acionador no Tag Manager.
export const whatsapp = (pedido = 'um orçamento') =>
  `https://wa.me/5538991276017?text=${encodeURIComponent(`Olá! Vim pelo site e quero ${pedido}.`)}`;

export const loja = {
  whatsappNumero: '(38) 99127-6017',
  fixoNumero: '(38) 3821-1957',
  fixoLink: 'tel:+553838211957',
  rua: 'R. Marcolino Evangelista Barbosa, 352',
  bairro: 'Centro, Janaúba - MG',
  mapa: 'https://www.google.com/maps/place/Decorjan+Vidra%C3%A7aria+Katia+cilene/data=!4m2!3m1!1s0x0:0x8b07a74aedc521a3',
  instagram: 'https://www.instagram.com/decorjanvidracaria/',
  semana: '8h às 18h',
  sabado: '8h às 12h',
};

// O id vira âncora: um anúncio de box pode abrir em decorjan.com.br/#box
export const servicos = [
  {
    id: 'box',
    titulo: 'Box para banheiro',
    texto: 'Box de vidro na medida do seu banheiro. Mande a largura do vão e uma foto.',
    botao: 'Orçar box',
    pedido: 'orçamento de box para banheiro',
    img: [box400, box800],
    alt: 'Box de vidro transparente em banheiro',
  },
  {
    id: 'portas-janelas',
    titulo: 'Portas e janelas blindex',
    texto: 'Portas e janelas de vidro para casa ou comércio. Diga quantas são e a medida de cada vão.',
    botao: 'Orçar blindex',
    pedido: 'orçamento de porta ou janela blindex',
    img: [porta400, porta800],
    alt: 'Porta de vidro de correr em área externa',
  },
  {
    id: 'sacada',
    titulo: 'Fechamento de sacada',
    texto: 'Sacada ou varanda fechada com vidro. Mande uma foto de frente e a largura.',
    botao: 'Orçar sacada',
    pedido: 'orçamento de fechamento de sacada',
    img: [sacada400, sacada800],
    alt: 'Sacada fechada com vidro',
  },
  {
    id: 'forro-pvc',
    titulo: 'Forro em PVC',
    texto: 'Forro para quartos, salas, varandas e lojas. Informe o tamanho do cômodo.',
    botao: 'Orçar forro',
    pedido: 'orçamento de forro em PVC',
    img: [pvc400, pvc800],
    alt: 'Forro de PVC branco em sala',
  },
  {
    id: 'persianas',
    titulo: 'Persianas',
    texto: 'Persianas na medida da sua janela. Mande a largura e a altura.',
    botao: 'Orçar persiana',
    pedido: 'orçamento de persiana',
    img: [persiana400, persiana800],
    alt: 'Persiana vertical em sala de estar',
  },
  {
    id: 'divisorias',
    titulo: 'Divisórias',
    texto: 'Divisórias para separar salas, escritórios e lojas. Conte o espaço que quer dividir.',
    botao: 'Orçar divisória',
    pedido: 'orçamento de divisória',
    img: [divisoria400, divisoria800],
    alt: 'Divisória de escritório com porta e visores de vidro',
  },
  {
    id: 'espelhos',
    titulo: 'Espelhos',
    texto: 'Espelhos sob medida para banheiro, quarto, sala ou loja. Mande a medida da parede.',
    botao: 'Orçar espelho',
    pedido: 'orçamento de espelho',
    img: [espelho400, espelho800],
    alt: 'Espelho retangular com moldura preta',
  },
  {
    id: 'fachadas',
    titulo: 'Fachadas comerciais',
    texto: 'Fachada de vidro para o seu comércio. Mande uma foto da frente da loja.',
    botao: 'Orçar fachada',
    pedido: 'orçamento de fachada',
    img: [fachada400, fachada800],
    alt: 'Fachada comercial com vidros',
  },
  {
    id: 'guarda-corpo',
    titulo: 'Guarda-corpo e corrimão',
    texto: 'Guarda-corpo e corrimão para escadas, varandas e sacadas. Informe o comprimento.',
    botao: 'Orçar guarda-corpo',
    pedido: 'orçamento de guarda-corpo ou corrimão',
    img: [gc400, gc800],
    alt: 'Guarda-corpo de vidro em varanda',
  },
];

export const passos = [
  { titulo: 'Mande foto e medidas', texto: 'Pelo WhatsApp, com o serviço que você precisa. Medida aproximada já ajuda.' },
  { titulo: 'Receba o orçamento', texto: 'A loja responde pelo próprio WhatsApp, no horário de atendimento.' },
  { titulo: 'Combine a medição e a instalação', texto: 'A equipe mede o local para o encaixe ficar certo e faz a instalação.' },
];

export const motivos = [
  { titulo: 'Mais de 30 anos de experiência', texto: 'Em vidro, espelho e acabamento para casas e empresas.' },
  { titulo: 'Loja no Centro de Janaúba', texto: 'Você sabe onde nos encontrar: R. Marcolino Evangelista Barbosa, 352.' },
  { titulo: 'Atendimento também na zona rural', texto: 'A equipe atende Janaúba, a zona rural e cidades vizinhas, como Porteirinha e Jaíba.' },
  { titulo: 'Mais de um serviço na mesma loja', texto: 'A Decorjan faz box, blindex, espelho, forro, persiana e divisória.' },
];

// Prazo, garantia e formas de pagamento entram aqui quando a loja confirmar.
export const duvidas = [
  {
    p: 'O que preciso enviar para receber um orçamento?',
    r: 'Uma foto do local, a largura e a altura aproximadas e o serviço que você quer. Se não souber medir, mande só a foto e converse com a equipe.',
  },
  {
    p: 'Vocês atendem fora de Janaúba?',
    r: 'Sim. Atendemos a zona rural de Janaúba e cidades vizinhas, como Porteirinha e Jaíba. Informe sua localização no WhatsApp.',
  },
  {
    p: 'O que muda o preço?',
    r: 'O tamanho, o tipo de vidro ou material, o acabamento e o local da instalação. Por isso o orçamento é feito para cada caso.',
  },
  {
    p: 'Atendem empresas?',
    r: 'Sim. Fazemos fachadas, divisórias, portas, espelhos e forros para lojas e escritórios.',
  },
  {
    p: 'Em que horário recebo resposta?',
    r: 'O atendimento é de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h.',
  },
];
