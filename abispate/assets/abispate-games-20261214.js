/** Two Abispa-te activities. State is component-local: no telemetry or storage. */
export const activityIds = ['caffeine-game', 'screen-game'];

const q = (prompt, answers, correct, feedback) => ({ prompt, answers, correct, feedback });
const myth = (prompt, fact, feedback) => q(prompt, ['Mito', 'Facto'], fact ? 1 : 0, feedback);

const caffeine = {
  title: 'Detetive das bebidas energéticas',
  description: 'Lê os rótulos, distingue mitos de factos e liga situações a possíveis efeitos.',
  icon: 'cup',
  levels: [
    { title: 'Lê o rótulo', questions: [
      q('A lata pequena tem 250 ml. O rótulo diz 32 mg de cafeína por 100 ml. Quanto tem a lata inteira?',
        ['32 mg', '80 mg', '125 mg'], 1, '250 ml são 2,5 porções de 100 ml. 32 × 2,5 = 80 mg.'),
      q('A lata grande tem 500 ml e a mesma concentração: 32 mg por 100 ml. Quanto tem a lata inteira?',
        ['160 mg', '80 mg', '32 mg'], 0, '500 ml são cinco porções de 100 ml. 32 × 5 = 160 mg. Com a mesma concentração, o dobro do volume tem o dobro da cafeína.'),
    ] },
    { title: 'Mito ou facto?', questions: [
      myth('Uma bebida energética recupera o descanso que perdi por dormir pouco.', false,
        'A cafeína pode fazer-te sentir mais desperto durante algum tempo, mas não substitui o sono.'),
      myth('Beber cafeína perto da hora de deitar pode dificultar o sono.', true,
        'Os efeitos variam de pessoa para pessoa. Sentires-te cansado não significa que a cafeína tenha deixado de fazer efeito.'),
      myth('Misturar uma bebida energética com álcool reduz o efeito do álcool no corpo.', false,
        'A cafeína não baixa a quantidade de álcool no sangue nem torna seguro conduzir. Sentir-te mais desperto não é o mesmo que estar sóbrio.'),
      myth('Uma energética tem sempre mais cafeína do que um café.', false,
        'Depende da bebida, da preparação e do tamanho da porção. Compara os miligramas da quantidade que tens mesmo à tua frente.'),
    ] },
    { title: 'Liga o sinal ao efeito', questions: [
      q('A personagem sente o coração a bater depressa. Que efeito descreve?',
        ['Sono interrompido', 'Coração acelerado', 'Dor de cabeça'], 1, 'O coração acelerado pode acontecer com cafeína. Por si só, este sinal não permite saber a causa.'),
      q('A personagem sente as mãos a tremer e custa-lhe ficar quieta. A que efeito corresponde?',
        ['Agitação física', 'Sono interrompido', 'Dor de cabeça'], 0, 'Tremores e inquietação podem ser sinais de agitação física. As pessoas não reagem todas da mesma maneira.'),
      q('A personagem demora a adormecer depois de uma bebida com cafeína à noite. Qual é a associação mais direta?',
        ['Ansiedade', 'Coração acelerado', 'Dificuldade em adormecer'], 2, 'A cafeína perto da hora de deitar pode dificultar o sono. O exercício não permite concluir a causa de um caso real.'),
      q('A personagem nota nervosismo e preocupação. Qual é a associação mais próxima?',
        ['Dor de cabeça', 'Ansiedade', 'Sono interrompido'], 1, 'Algumas pessoas sentem mais nervosismo com cafeína. Isto não é um diagnóstico de ansiedade.'),
      q('Depois de deixar de beber cafeína de repente, após consumo habitual, a personagem relata dor na cabeça. Qual é o sinal descrito?',
        ['Coração acelerado', 'Agitação física', 'Dor de cabeça'], 2, 'A dor de cabeça pode surgir após uma redução brusca do consumo habitual. Uma dor de cabeça também pode ter outras causas.'),
    ] },
  ],
  sources: [
    ['EFSA: cafeína', 'https://www.efsa.europa.eu/en/topics/topic/caffeine'],
    ['MedlinePlus: cafeína', 'https://medlineplus.gov/caffeine.html'],
    ['CDC: álcool e cafeína', 'https://www.cdc.gov/alcohol/about-alcohol-use/alcohol-caffeine.html'],
  ],
};

const screen = {
  title: 'Preso no Ecrã 2.0',
  description: 'Nove desafios para perceber o que puxa pela tua atenção e experimentar escolhas diferentes.',
  icon: 'phone',
  levels: [
    { title: 'O que prende a atenção?', questions: [
      q('Um vídeo acaba e começa logo o seguinte sem tocares no ecrã. Que mecanismo está a funcionar?',
        ['Reprodução automática', 'Modo não incomodar', 'Limite de tempo'], 0, 'A reprodução automática corta a pausa em que podias decidir se ias continuar. Experimenta desativá-la.'),
      q('O teu feed mostra cada vez mais vídeos parecidos com os que já viste. O que pode explicar isso?',
        ['Toda a gente vê o mesmo feed', 'Um sistema aprende com sinais como o que vês', 'O feed está em ordem alfabética'], 1, 'As recomendações podem usar o que vês, de que gostas ou em que clicas. O que aparece em destaque não é necessariamente o mais importante.'),
      q('Uma app avisa: «Não percas a tua sequência!» Que efeito tenta produzir?',
        ['Confirmar que tens bateria', 'Mostrar há quanto tempo dormes', 'Criar vontade de voltar para não perder a sequência'], 2, 'As sequências dão-te um motivo extra para voltar. Podes perguntar: «Quero mesmo abrir ou só não quero perder a sequência?»'),
    ] },
    { title: 'O que muda no meu dia?', questions: [
      q('Querias dormir às 23h, mas os vídeos empurraram a hora para a meia-noite. O que mudou de forma mais direta?',
        ['A importância dos vídeos', 'O tempo disponível para dormir', 'As horas do dia seguinte'], 1, 'Neste exemplo, ficou menos uma hora disponível para dormir. A pergunta não é se todos os ecrãs fazem mal, mas o que esse tempo substituiu.'),
      q('Durante os trabalhos de casa, cada alerta faz-te abrir o telemóvel. O que podes testar?',
        ['Silenciar alertas durante um bloco de estudo', 'Responder mais depressa a cada alerta', 'Abrir mais apps ao mesmo tempo'], 0, 'Silenciar notificações reduz interrupções. Experimenta e compara quanto consegues fazer com e sem alertas.'),
      q('Usaste uma videochamada para falar com um amigo e, noutro dia, ficaste a deslizar sem vontade. Que pergunta ajuda a distinguir os casos?',
        ['Em que aparelho foi?', 'Quantas cores tinha a app?', 'O uso serviu para o que querias fazer?'], 2, 'O tempo, o propósito e o efeito importam. Uma chamada para manter contacto não é o mesmo que continuar num feed por impulso.'),
    ] },
    { title: 'Que escolha quero testar?', questions: [
      q('Vais abrir uma app só para ver uma mensagem. Qual é um plano concreto para não ficares no feed?',
        ['Ver o feed primeiro e responder depois', 'Responder e fechar a app logo a seguir', 'Esperar que a app decida quando parar'], 1, 'Uma intenção concreta ajuda: «Abro para responder e fecho quando acabar.»'),
      q('Queres dar mais espaço ao descanso à noite. Qual destas experiências podes pôr em prática?',
        ['Abrir todos os avisos antes de dormir', 'Mudar de app quando te cansares', 'Deixar o telemóvel a carregar fora do quarto antes de deitar'], 2, 'Mudar o ambiente facilita a decisão. Escolhe uma opção que funcione para ti e observa como corre.'),
      q('Um limite não resultou no primeiro dia. O que faz mais sentido fazer a seguir?',
        ['Perceber o que aconteceu e experimentar um ajuste pequeno', 'Concluir que nunca vais conseguir', 'Desistir de experimentar outras estratégias'], 0, 'Uma tentativa dá-te informação. Ajusta o plano ou fala com alguém de confiança se precisares de ideias.'),
    ] },
  ],
  sources: [['American Psychological Association: recomendações sobre vídeos e adolescentes',
    'https://www.apa.org/topics/social-media-internet/healthy-teen-video-viewing'],
    ['OMS Europa: inquérito HBSC sobre redes sociais e jogos', 'https://www.who.int/europe/publications/i/item/9789289061322']],
};

const commitments = [
  'Ao começar a estudar, ativo o modo não incomodar até fazer uma pausa.',
  'Antes de me deitar, deixo o telemóvel a carregar fora do quarto.',
  'Antes de abrir uma app, decido o que quero fazer e quando a fecho.',
];

export const newActivities = activityIds.map((id, i) => {
  const { title, description } = [caffeine, screen][i];
  return { id, title, description };
});

export function makeAbispateGames(React) {
  const h = React.createElement;
  const { useEffect, useRef, useState } = React;
  const btn = (label, fn, className = 'ab-button ab-button-yellow', extra = {}) =>
    h('button', { type: 'button', className, onClick: fn, ...extra }, label);

  function symbol(type) {
    return h('span', { className: 'ab-entry-icon ab-sky ab-game2-symbol', 'aria-hidden': true },
      h('svg', { viewBox: '0 0 24 24', width: 26, height: 26, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', focusable: false },
      h('path', { d: type === 'cup' ?
        'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h2a2 2 0 0 1 0 4h-2M3 22h15M8 3v2m5-2v2' :
        'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm3 16h2M10 5h4' })),
    );
  }

  return function AbispateGame({ id, Calculator }) {
    const isCaffeine = id === activityIds[0], game = isCaffeine ? caffeine : screen;
    const all = game.levels.flatMap((level, i) => level.questions.map((question, j) => ({ ...question, level: i, step: j })));
    const [stage, setStage] = useState('intro');
    const [index, setIndex] = useState(0);
    const [chosen, choose] = useState(null);
    const [score, setScore] = useState(0);
    const [commitment, setCommitment] = useState(null);
    const [selectedCommitment, setSelectedCommitment] = useState(false);
    const returnTo = useRef('intro');
    const openCalculator = () => { returnTo.current = stage; setStage('calculator'); };
    const focus = useRef(null);
    useEffect(() => { if (stage !== 'intro') focus.current?.focus(); }, [stage, index]);
    const question = all[index];
    const start = () => {
      setIndex(0); choose(null); setScore(0); setCommitment(null); setSelectedCommitment(false); setStage('quiz');
    };

    const foot = h('footer', { className: 'ab-game2-foot' },
      h('p', { className: 'ab-muted' },
        'Jogo educativo, sem validação clínica. A pontuação só conta as respostas deste jogo e não é um diagnóstico. As escolhas deste jogo não são guardadas nem enviadas.'),
      h('p', { className: 'ab-source' }, 'Fontes: ', ...game.sources.flatMap(([label, url], i) =>
        [i > 0 ? ' · ' : '', h('a', { key: url, href: url, target: '_blank', rel: 'noopener noreferrer' }, label)])));
    const heading = title => h('h2', { tabIndex: -1, ref: focus }, title);

    if (stage === 'intro') return h('article', { className: 'ab-article ab-game2' },
      h('div', { className: 'ab-game2-intro' }, symbol(game.icon), h('div', null,
        heading(`${game.levels.length} níveis · ${all.length} desafios`),
        h('p', { className: 'ab-muted' }, 'Experimenta ao teu ritmo. Depois de cada escolha, vê a explicação.',
          !isCaffeine && ' Cada resposta certa vale 10 pontos, até 90.'))),
      h('ol', { className: 'ab-game2-level-list' }, ...game.levels.map(level => h('li', { key: level.title }, level.title))),
      btn('Começar desafios', start),
      isCaffeine && btn('Abrir calculadora de bebidas energéticas', openCalculator, 'ab-button ab-button-outline'),
      foot);

    if (stage === 'calculator') return h('div', { className: 'ab-game2' },
      heading('Calculadora de bebidas energéticas'),
      h('p', { className: 'ab-muted' }, 'Compara os rótulos na mesma calculadora que encontras em Atividades.'),
      Calculator && h(Calculator),
      btn(returnTo.current === 'result' ? 'Voltar ao resultado' : 'Voltar aos desafios', () => setStage(returnTo.current), 'ab-button ab-button-outline'),
      foot);

    if (stage === 'result') {
      const profile = score >= 9 ? 'Detetive das bebidas energéticas' : score >= 6 ? 'Consumidor atento' : 'Em alerta';
      return h('article', { className: 'ab-article ab-game2' },
        h('div', { className: 'ab-note ab-game2-result' },
          heading(isCaffeine ? profile : 'Desafios concluídos!'),
          h('p', { role: 'status' }, `${score} de ${all.length} respostas certas.`,
            !isCaffeine && ` ${score * 10} de 90 pontos.`),
          h('p', null, isCaffeine ? 'Este perfil é só um título do jogo. Não descreve o teu consumo ou a tua saúde.' :
            'A pontuação é sobre os cenários do jogo, não sobre quanto tempo passas ao ecrã.')),
        isCaffeine ?
          btn('Comparar bebidas na calculadora', openCalculator, 'ab-button ab-button-outline') :
          h('section', { className: 'ab-game2-commit' },
            h('h3', null, 'Um compromisso à tua escolha'),
            h('p', null, 'Se quiseres, escolhe uma pequena experiência para testar amanhã. A escolha é opcional.'),
            h('div', { className: 'ab-activity-options' }, ...commitments.map((sentence, i) =>
              btn(sentence, () => { setCommitment(i); setSelectedCommitment(false); }, 'ab-button ab-button-outline', {
                key: sentence, 'aria-pressed': commitment === i,
              }))),
            btn('Escolher este compromisso', () => setSelectedCommitment(true), 'ab-button ab-button-yellow', { disabled: commitment === null }),
            selectedCommitment && h('p', { className: 'ab-note', role: 'status' }, 'O meu compromisso: ', commitments[commitment])),
        btn('Jogar outra vez', start, 'ab-button ab-button-outline'), foot);
    }

    return h('article', { className: 'ab-article ab-game2' },
      h('p', { className: 'ab-eyebrow' }, `Nível ${question.level + 1} de 3 · ${game.levels[question.level].title}`),
      h('p', { className: 'ab-muted ab-game2-tally' },
        `Desafio ${index + 1} de ${all.length} · Pontuação: ${isCaffeine ? score : score * 10 + ' / 90'}`),
      h('div', { className: 'ab-activity-progress', role: 'progressbar',
        'aria-label': 'Desafios respondidos', 'aria-valuemin': 0, 'aria-valuemax': all.length,
        'aria-valuenow': index + Number(chosen !== null) },
      h('span', { style: { width: `${(index + Number(chosen !== null)) / all.length * 100}%` } })),
      heading(question.prompt),
      h('div', { className: 'ab-activity-options' }, ...question.answers.map((answer, i) =>
        btn(answer, () => {
          if (chosen !== null) return;
          choose(i); if (i === question.correct) setScore(v => v + 1);
        }, 'ab-button ab-button-outline', { key: answer, disabled: chosen !== null, 'aria-pressed': chosen === i,
          'data-correct': chosen !== null && i === question.correct ? 'true' : undefined }))),
      chosen !== null && h('div', { className: 'ab-note ab-reveal' },
        h('div', { role: 'status' }, h('h3', null, chosen === question.correct ? 'Isso mesmo!' : 'Vamos perceber.'),
          h('p', null, 'Resposta: ', question.answers[question.correct], '. ', question.feedback)),
        btn(index + 1 === all.length ? 'Ver resultado' : all[index + 1].level > question.level ? 'Próximo nível' : 'Próximo desafio',
          () => {
            if (index + 1 === all.length) setStage('result');
            else { setIndex(index + 1); choose(null); }
          })),
      foot);
  };
}
