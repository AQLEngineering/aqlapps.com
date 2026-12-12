export function makeLiaComposer(React) {
  const h = React.createElement;
  const lang = 'pt-PT';
  const fallback = 'O ditado local não está disponível neste navegador. Podes escrever ou usar o microfone do teclado do teu dispositivo, se estiver disponível.';
  return function LiaComposer({value, setValue, send, busy}) {
    const [mode, setMode] = React.useState('idle');
    const [notice, setNotice] = React.useState('');
    const [speaking, setSpeaking] = React.useState(false);
    const [caption, setCaption] = React.useState('');
    const [showCaption, setShowCaption] = React.useState(false);
    const task = React.useRef(null);
    const box = React.useRef(null);
    const sending = React.useRef(false);

    function cancel() {
      const current = task.current;
      task.current = null;
      if (current) {
        clearTimeout(current.timer);
        clearTimeout(current.silence);
        clearTimeout(current.fade);
        const speech = current.speech;
        if (speech) {
          speech.onresult = speech.onerror = speech.onend = speech.onstart = speech.onspeechstart = speech.onspeechend = null;
          try { speech.abort(); } catch {}
        }
      }
    }
    React.useEffect(() => {
      const pause = () => {
        if (task.current) {
          cancel();
          setMode('idle');
          setNotice('Ditado interrompido. O texto que já tinhas mantém-se.');
        }
      };
      const hide = () => { if (document.hidden) pause(); };
      document.addEventListener('visibilitychange', hide);
      window.addEventListener('pagehide', pause);
      return () => {
        document.removeEventListener('visibilitychange', hide);
        window.removeEventListener('pagehide', pause);
        cancel();
      };
    }, []);
    React.useEffect(() => {
      sending.current = busy;
      if (busy && task.current) {
        cancel();
        setMode('idle');
        setNotice('');
      }
    }, [busy]);

    async function dictate() {
      if (busy || sending.current) return;
      if (task.current) {
        if (task.current.phase !== 'active') {
          cancel();
          setMode('idle');
          setNotice('Ditado cancelado.');
          return;
        }
        try {
          task.current.phase = 'stopping';
          task.current.speech.stop();
          setMode('stopping');
          setNotice('A terminar o ditado…');
        } catch { cancel(); setMode('idle'); setNotice('Não foi possível terminar o ditado. Podes tentar novamente.'); }
        return;
      }
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (typeof Recognition?.available !== 'function' || !('processLocally' in Recognition.prototype)) {
        setNotice(fallback);
        box.current?.focus();
        return;
      }
      const current = {speech:null, timer:null, phase:'preparing'};
      task.current = current;
      setSpeaking(false);
      setCaption('');
      setShowCaption(false);
      setMode('preparing');
      setNotice('A verificar o ditado em português…');
      const finish = message => {
        if (task.current !== current) return;
        cancel();
        setMode('idle');
        setNotice(message);
        box.current?.focus();
      };
      current.timer = setTimeout(() => finish('O ditado demorou demasiado. Podes tentar novamente ou escrever.'), 45000);
      try {
        const options = {langs:[lang],processLocally:true};
        const availability = await Recognition.available(options);
        if (task.current !== current) return;
        if (availability !== 'available') {
          if (availability !== 'downloadable' || typeof Recognition.install !== 'function') return finish(fallback);
          setNotice('A instalar o idioma no dispositivo. O microfone ainda não está ligado.');
          const installed = await Recognition.install(options);
          if (task.current !== current) return;
          if (!installed) return finish(fallback);
        }
        const speech = new Recognition();
        current.speech = speech;
        speech.lang = lang;
        speech.processLocally = true;
        if (speech.processLocally !== true) return finish(fallback);
        speech.continuous = true;
        speech.interimResults = true;
        let gotText = false;
        let hasBoundary = false;
        const finalIndices = new Set();
        const signal = active => {
          if (task.current !== current || current.phase !== 'active') return;
          hasBoundary = true;
          clearTimeout(current.silence);
          setSpeaking(active);
        };
        speech.onspeechstart = () => signal(true);
        speech.onspeechend = () => signal(false);
        speech.onstart = () => {
          if (task.current !== current) return;
          current.phase = 'active';
          setMode('active');
          setNotice('Microfone ligado. Carrega em «Parar ditado» para rever.');
        };
        speech.onresult = event => {
          if (task.current !== current) return;
          const results = Array.from(event.results);
          const start = event.resultIndex ?? 0;
          const committed = [];
          for (let i = start; i < results.length; i++) {
            if (!results[i].isFinal || finalIndices.has(i)) continue;
            finalIndices.add(i);
            const phrase = (results[i][0]?.transcript || '').trim();
            if (phrase) committed.push(phrase);
          }
          if (committed.length) {
            gotText = true;
            setValue(previous => [previous.trimEnd(), ...committed].filter(s => s.trim()).join(' ').slice(0,500));
          }
          if (current.phase !== 'active') return;
          const interim = results.filter(result => !result.isFinal).map(result => result[0]?.transcript || '').join(' ').trim();
          const text = interim || committed.join(' ');
          if (text) {
            setCaption(text.split(/\s+/).slice(-16).join(' '));
            setShowCaption(true);
            clearTimeout(current.fade);
            current.fade = setTimeout(() => setShowCaption(false), 2500);
          }
          if (!hasBoundary && text) {
            clearTimeout(current.silence);
            setSpeaking(Boolean(interim));
            if (interim) current.silence = setTimeout(() => setSpeaking(false), 1100);
          }
        };
        speech.onerror = ({error}) => finish(
          error === 'not-allowed' || error === 'service-not-allowed' ? 'O microfone não está autorizado. Podes escrever ou permitir o acesso nas definições do navegador.' :
          error === 'no-speech' ? 'Não consegui ouvir a pergunta. Podes tentar novamente ou escrever.' :
          error === 'language-not-supported' ? fallback : 'Não foi possível usar o microfone. Podes tentar novamente ou escrever.'
        );
        speech.onend = () => finish(gotText ? 'Confirma o texto antes de enviar.' : 'Não apanhámos nenhuma frase. Podes tentar novamente ou escrever.');
        speech.start();
      } catch {
        finish(fallback);
      }
    }
    return h('form',{className:'ab-lia-form',onSubmit:event=>{event.preventDefault(); if (!task.current) send(value);}},
      h('label',{htmlFor:'ab-lia-question'},'A tua mensagem'),
      h('textarea',{ref:box,id:'ab-lia-question',value,onChange:event=>setValue(event.target.value),maxLength:500,rows:3,'aria-describedby':'ab-lia-voice-hint'}),
      h('div',{className:'ab-lia-composer-actions'},
        h('button',{type:'button',className:'ab-button ab-button-outline ab-lia-mic',disabled:busy||mode==='stopping','aria-pressed':mode==='active',onClick:dictate},
          h('svg',{width:20,height:20,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
            h('rect',{x:9,y:2,width:6,height:13,rx:3}),h('path',{d:'M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6'})
          ),
          mode==='active'?'Parar ditado':mode==='preparing'?'Cancelar ditado':mode==='stopping'?'A terminar…':'Ditar pergunta'
        ),
        h('button',{type:'submit',className:'ab-button ab-button-yellow',disabled:busy||mode!=='idle'||!value.trim()},busy?'A responder…':'Enviar à LIA')
      ),
      (mode==='active'||mode==='stopping') && h('div',{className:'ab-lia-live','aria-hidden':true,'data-speaking':mode==='active'&&speaking},
        h('div',{className:'ab-lia-live-wave'}, [12,22,32,20,38,44,32,40,25,30,14].map((height,index)=>h('i',{key:index,style:{'--height':height+'px','--delay':(-60*index)+'ms'}}))),
        h('div',{className:'ab-lia-live-caption','data-visible':showCaption&&mode==='active'},caption)
      ),
      h('p',{id:'ab-lia-voice-hint',className:'ab-lia-dictation-hint'},'O ditado integrado é processado no dispositivo. Só o texto que confirmares segue para a LIA. Não incluas nomes ou contactos.'),
      h('p',{role:'status',className:'ab-lia-dictation-status'},notice)
    );
  };
}
