/* Abispa-te: locally rendered PEGI illustrations and puzzle help. */
export const ICAD_SUBSTANCES = 'https://www.icad.pt/Accordion/Index/47?languageId=1';
export const ICAD_1414 = 'https://www.icad.pt/ImageContent/Index/21?languageId=0';
export const PEGI_DESCRIPTORS = 'https://pegi.info/pt-pt/what-do-the-labels-mean';
export const CCE_HOMEPAGE = 'https://www.ccesmoriz.pt/';

const scenes = [
  { sky:'#edf6e3', land:'#b8d692', accent:'#cf6e52', icon:'M32 63h140M54 63V42l17-14 17 14v21m-23 0V49h12v14m32-2V35m0 14c-23-1-24-16-16-18 7-2 14 2 16 11m0 12c21-3 24-16 16-18-5-2-12 1-16 12m32 4h16m-8-4v8' },
  { sky:'#e6f4fb', land:'#a4cba9', accent:'#557fb3', icon:'M44 63h118M52 62V34h29v28m-29-24h29m-19-4v28m11-28v28m57-15a12 12 0 1 1-24 0 12 12 0 0 1 24 0m-16-4 4-2 4 3-2 5h-5zm33-1h12m-6-6v12' },
  { sky:'#f0ebfa', land:'#c0b9dc', accent:'#78669a', icon:'M44 64h117m-102 0V36h51v28m-57-28 31-23 32 23m-38 28V49h13v15m7-23h6m-36 0h6m64-17a12 12 0 0 0 9 18 13 13 0 1 1-9-18zm7-5v7m-3-3h6' },
  { sky:'#fff1df', land:'#f1cfad', accent:'#b46893', icon:'M40 63h126m-91-7V28l26-5v27m-26 6a9 6 0 1 1-18 0 9 6 0 0 1 18 0zm26-6a9 6 0 1 1-18 0 9 6 0 0 1 18 0zm18-12h25m-13-13v25m22 5h8m-4-4v8' },
  { sky:'#ecf2fa', land:'#b6cadd', accent:'#6673a8', icon:'M47 64h110M85 22l18 11 8 21-26 9-25-9 7-21zm0 0v41m-18-30 18 10 18-10m23 10 4-9 4 9 10 4-10 4-4 9-4-9-9-4z' },
  { sky:'#e8f4f4', land:'#a8cacb', accent:'#507e82', icon:'M43 63h121M60 62V45h26v17m5 0V36h27v26m-27-26 14-9 13 9m15 6v20m0-14c-10-4-10-12-5-15 3-2 9-1 11 4 3 6-1 11-6 11m-65 3h7m23-8h8' },
  { sky:'#eaeafa', land:'#bebed7', accent:'#605e8f', icon:'M40 63h125m-103 0V38h55v25m-55-25 27-16 28 16m-33 25V47h12v16m38-32a12 12 0 0 0 9 17 12 12 0 1 1-9-17zm10-11v8m-4-4h8' },
  { sky:'#f1edf7', land:'#c7c0d8', accent:'#706488', icon:'M40 64h125m-110 0V41h26v23m7 0V30h33v34m8 0V47h17v17m-82-17h6m-6 7h6m25-16h5m8 0h5m-18 9h5m8 0h5m-18 9h5m8 0h5' },
];

export function makeAbispateRefinements(React) {
  const h = React.createElement;
  function GameScene({ index }) {
    const scene = scenes[index];
    if (!scene) return null;
    return h('svg', { className:'ab-pegi-scene', viewBox:'0 0 206 82', 'aria-hidden':true, focusable:false },
      h('rect', {width:206,height:82,rx:14,fill:scene.sky}),
      h('path', {d:'M0 65Q27 55 54 61T110 64T169 61T206 66V68Q206 82 192 82H14Q0 82 0 68Z',fill:scene.land,opacity:.75}),
      h('path', {d:scene.icon,fill:'none',stroke:'#153b57',strokeWidth:2.1,strokeLinecap:'round',strokeLinejoin:'round'}),
      h('circle',{cx:39,cy:24,r:4,fill:scene.accent}),
      h('circle',{cx:165,cy:31,r:3,fill:scene.accent,opacity:.85}));
  }
  function PuzzleInstructions({ src }) {
    const ref = React.useRef(null);
    const open = () => { if (!ref.current?.open) ref.current?.showModal(); };
    return h('div', {className:'ab-puzzle-inline-help'},
      h('button', {type:'button', className:'ab-button ab-button-outline', 'aria-haspopup':'dialog', onClick:open}, 'Ver imagem e como jogar'),
      h('dialog', {ref,className:'ab-puzzle-help-dialog','aria-labelledby':'ab-puzzle-help-title',onClick:e=>{if(e.target===e.currentTarget)e.currentTarget.close();}},
        h('div', {className:'ab-puzzle-help-inner'},
          h('h2', {id:'ab-puzzle-help-title'}, 'Imagem completa e regras'),
          h('img', {className:'ab-puzzle-reference',src,alt:'Imagem completa que deves reconstruir no puzzle'}),
          h('p', null, 'Toca numa peça vizinha do espaço vazio para a deslizar. No teclado, usa as setas. Se precisares, usa Desfazer para voltar ao movimento anterior.'),
          h('form',{method:'dialog'}, h('button',{className:'ab-button ab-button-navy'},'Fechar')))));
  }
  return { GameScene, PuzzleInstructions };
}
