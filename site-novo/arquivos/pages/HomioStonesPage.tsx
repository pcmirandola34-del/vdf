import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Topo from '../components/homio-stones/Topo';
import Plataforma from '../components/homio-stones/Plataforma';
import Diferenciais from '../components/homio-stones/Diferenciais';
import Depoimento from '../components/homio-stones/Depoimento';
import Fecho from '../components/homio-stones/Fecho';
import Resultados from '../components/homio-stones/Resultados';
import Duvidas from '../components/homio-stones/Duvidas';
import Agendar from '../components/homio-stones/Agendar';
import VoltarAoTopo from '../components/homio-stones/VoltarAoTopo';
import { ligar } from '../components/homio-stones/interface/index.js';
import estilo from '../components/homio-stones/estilo.css?raw';
import { useCaminho, useIdioma } from '../i18n';

/** Âncora do cartão de agendar, alvo do botão do menu. */
const ANCORA_AGENDA = 'agendar';

/* No servidor não há layout para medir, e o React avisa quem tenta. */
const useAntesDePintar = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const semAssinatura = () => () => {};

/**
 * A página já veio pronta do servidor?
 *
 * Sim na primeira carga (o HTML pré-renderizado) e não quando se chega aqui por
 * um link de dentro do site. Muda só como as animações começam.
 */
function useVeioPronta(): boolean {
  const pronta = useSyncExternalStore(semAssinatura, () => false, () => true);
  const [primeira] = useState(pronta);
  return primeira;
}

/**
 * Liga as animações numa página que a pessoa já está vendo.
 *
 * O que está na tela fica como está: só o que vem depois entra com animação ao
 * rolar. A classe "ligando" segura as transições durante a troca.
 */
function assumirPaginaPronta(raiz: HTMLElement) {
  const naTela = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;
  raiz.classList.add('ligando');
  raiz.querySelectorAll('[data-revelar]').forEach((el) => naTela(el) && el.classList.add('visivel'));
  const vitrine = raiz.querySelector('.vitrine');
  if (vitrine && naTela(vitrine)) raiz.querySelectorAll('.ficha').forEach((el) => el.classList.add('vista'));
  raiz.classList.add('js');
  void raiz.offsetWidth;
  raiz.classList.remove('ligando');
}

/**
 * A landing em si, entre o menu e o rodapé do site.
 *
 * O estilo vai num <style> junto com ela, e não no index.css: entra e sai com a
 * página, e todas as regras começam com .homio-stones. O ?raw é o formato que o
 * esbuild da pré-renderização (scripts/renderizar-corpo.js) também entende.
 */
const Landing: React.FC = () => {
  const raiz = useRef<HTMLDivElement>(null);
  const interfaceLigada = useRef<ReturnType<typeof ligar> | null>(null);
  const veioPronta = useVeioPronta();
  const comIdioma = useCaminho();
  const navegar = useNavigate();

  useAntesDePintar(() => {
    const el = raiz.current;
    if (!el) return;
    /* Chegando por um link do site, a rolagem ainda é a da página anterior, e o
       App só a zera depois deste efeito, com a rolagem suave do site. Aqui ela
       vai direto, para as medidas e as entradas valerem desde o topo. */
    if (veioPronta) assumirPaginaPronta(el);
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const ligada = ligar(el);
    interfaceLigada.current = ligada;
    return () => {
      interfaceLigada.current = null;
      ligada.desligar();
    };
  }, [veioPronta]);

  /** O botão de agendar do menu leva ao cartão do fim, como nas páginas de segmento. */
  const irParaAgenda = () => {
    const destino = document.getElementById(ANCORA_AGENDA);
    if (destino && interfaceLigada.current) interfaceLigada.current.irPara(destino);
    else if (destino) destino.scrollIntoView({ block: 'start' });
    else navegar(comIdioma('/agendar-demo'));
  };

  return (
    <>
      <Header onOpenModal={irParaAgenda} darkMode={true} />

      <div ref={raiz} className={veioPronta ? 'homio-stones' : 'homio-stones js'}>
        <style dangerouslySetInnerHTML={{ __html: estilo }} />
        <div className="fundo-trilho" aria-hidden="true">
          <div className="fundo-brilho" />
        </div>

        <main id="conteudo" tabIndex={-1}>
          <Topo />
          <Plataforma />
          <Diferenciais />
          <Depoimento />
          <Fecho />
          <Resultados />
          <Duvidas />
          <Agendar />
        </main>

        <VoltarAoTopo />
      </div>

      <Footer />
    </>
  );
};

/**
 * Homio Stones, o produto para quem vende pedra natural.
 *
 * A landing nasceu como página avulsa, no repositório vdf, e um gerador a
 * converteu para cá: são os arquivos que começam com "Gerado de". Pode editar
 * direto aqui. Quando vier versão nova de lá, o instalador do pacote para nos
 * arquivos editados e diz quais são, para nenhuma edição se perder.
 *
 * A chave pelo idioma monta a página de novo ao trocar de PT para EN: o sistema
 * de interface mede e conta em cima do texto que está na tela.
 */
const HomioStonesPage: React.FC = () => <Landing key={useIdioma()} />;

export default HomioStonesPage;
