// covers.jsx — ATEPSA news cover directions (1280×720)
// Each <CoverNN> is a self-contained 1280×720 frame. Brand: navy #2E3863,
// cyan #6CC4C7, Source Sans 3 + JetBrains Mono. Document = portrait A4 screenshot.

const C = {
  navy: '#2E3863',
  navyDeep: '#232b4d',
  navy900: '#1A2138',
  ink: '#1A2138',
  blue: '#4B73AC',
  blueLight: '#6F9BC4',
  cyan: '#6CC4C7',
  cyanSoft: '#9ED6D8',
  bg: '#F5F7FA',
  panel: '#E9EDF3',
  border: '#E5E9F0',
  white: '#FFFFFF',
};
const SANS = '"Source Sans 3", system-ui, -apple-system, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

const TITLE = 'Convocatoria a Congreso Extraordinario de Delegados Congresales de ATEPSA';
const KICKER = 'ACTUALIDAD';
const DATE = '21 MAY 2026';
const DOC = 'assets/documento.png';
const SEAL = 'assets/sello.png';
const WORD = 'assets/wordmark-blanco.png';

// ---- frame shell -----------------------------------------------------------
function Frame({ children, bg }) {
  return (
    <div style={{
      position: 'relative', width: 1280, height: 720, overflow: 'hidden',
      background: bg || C.navy, fontFamily: SANS, color: C.white,
      WebkitFontSmoothing: 'antialiased',
    }}>{children}</div>
  );
}

// ---- small atoms -----------------------------------------------------------
function Kicker({ color = C.cyan, label = KICKER }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <span style={{ width: 38, height: 4, background: color, borderRadius: 2 }}></span>
      <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 600, letterSpacing: 3.5, color }}>{label}</span>
    </div>
  );
}
function Wordmark({ w = 150, style }) {
  return <img src={WORD} alt="ATEPSA" style={{ width: w, height: 'auto', display: 'block', ...style }} />;
}
function Seal({ size = 64, style }) {
  return <img src={SEAL} alt="ATEPSA" style={{ width: size, height: size, display: 'block', ...style }} />;
}
// Document rendered as an elevated paper card
function DocCard({ w = 360, tilt = 0, ring = true, style }) {
  return (
    <div style={{
      width: w, transform: tilt ? `rotate(${tilt}deg)` : 'none',
      background: C.white, padding: 0, borderRadius: 4,
      boxShadow: '0 2px 4px rgba(15,28,69,0.10), 0 30px 70px rgba(15,28,69,0.45)',
      outline: ring ? '1px solid rgba(255,255,255,0.10)' : 'none',
      ...style,
    }}>
      <img src={DOC} alt="documento" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 4 }} />
    </div>
  );
}

/* ========================================================================
   01 · INSTITUCIONAL — refinada del ejemplo (cian en vez de amarillo)
   ===================================================================== */
function Cover01() {
  return (
    <Frame bg={C.navy}>
      {/* right document zone over a faint lighter wash */}
      <div style={{ position: 'absolute', right: 0, top: 0, width: 470, height: 720,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))' }}></div>
      <DocCard w={350} style={{ position: 'absolute', right: 72, top: 105 }} />
      {/* left text */}
      <div style={{ position: 'absolute', left: 72, top: 96, width: 640 }}>
        <Kicker />
        <h1 style={{ margin: '26px 0 0', fontSize: 56, lineHeight: 1.06, fontWeight: 800,
          letterSpacing: -1.2, color: C.white, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 72, bottom: 60, display: 'flex', alignItems: 'center', gap: 18 }}>
        <Wordmark w={132} />
        <span style={{ width: 1, height: 26, background: 'rgba(255,255,255,0.2)' }}></span>
        <span style={{ fontFamily: MONO, fontSize: 13, letterSpacing: 1.5, color: C.cyanSoft }}>{DATE}</span>
      </div>
    </Frame>
  );
}

/* ========================================================================
   02 · SPLIT CLARO — panel claro a la derecha, divisor cian
   ===================================================================== */
function Cover02() {
  return (
    <Frame bg={C.navy}>
      <div style={{ position: 'absolute', right: 0, top: 0, width: 512, height: 720, background: C.panel }}></div>
      <div style={{ position: 'absolute', left: 768, top: 0, width: 3, height: 720, background: C.cyan }}></div>
      <DocCard w={330} ring={false} style={{ position: 'absolute', right: 91, top: 96,
        boxShadow: '0 2px 6px rgba(15,28,69,0.12), 0 24px 50px rgba(15,28,69,0.22)' }} />
      <div style={{ position: 'absolute', left: 64, top: 56 }}><Seal size={56} /></div>
      <div style={{ position: 'absolute', left: 64, top: 188, width: 620 }}>
        <Kicker />
        <h1 style={{ margin: '24px 0 0', fontSize: 54, lineHeight: 1.07, fontWeight: 800,
          letterSpacing: -1.1, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 64, bottom: 56, fontFamily: MONO, fontSize: 13,
        letterSpacing: 1.5, color: C.cyanSoft }}>ATEPSA · P.G. N° 348 · {DATE}</div>
    </Frame>
  );
}

/* ========================================================================
   03 · A SANGRE — documento full-bleed derecha, feather navy
   ===================================================================== */
function Cover03() {
  return (
    <Frame bg={C.navy}>
      <div style={{ position: 'absolute', right: 0, top: 0, width: 600, height: 720, overflow: 'hidden' }}>
        <img src={DOC} alt="documento" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
        {/* feather into navy on the left edge */}
        <div style={{ position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, #2E3863 0%, rgba(46,56,99,0.55) 14%, rgba(46,56,99,0) 34%)' }}></div>
      </div>
      <div style={{ position: 'absolute', left: 72, top: 110, width: 600 }}>
        <Kicker />
        <h1 style={{ margin: '26px 0 0', fontSize: 58, lineHeight: 1.05, fontWeight: 800,
          letterSpacing: -1.3, textWrap: 'pretty',
          textShadow: '0 2px 30px rgba(15,28,69,0.5)' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 72, bottom: 58 }}><Wordmark w={128} /></div>
    </Frame>
  );
}

/* ========================================================================
   04 · DIAGONAL — corte diagonal navy sobre documento, filo cian
   ===================================================================== */
function Cover04() {
  return (
    <Frame bg={C.panel}>
      {/* document layer on the right behind the diagonal */}
      <img src={DOC} alt="documento" style={{ position: 'absolute', right: 0, top: 0, height: 720,
        width: 560, objectFit: 'cover', objectPosition: 'top center' }} />
      {/* navy diagonal panel */}
      <div style={{ position: 'absolute', inset: 0,
        background: C.navy, clipPath: 'polygon(0 0, 64% 0, 50% 100%, 0 100%)' }}></div>
      {/* cyan edge */}
      <div style={{ position: 'absolute', inset: 0,
        background: C.cyan, clipPath: 'polygon(64% 0, 65.1% 0, 51.1% 100%, 50% 100%)' }}></div>
      <div style={{ position: 'absolute', left: 72, top: 122, width: 600 }}>
        <Kicker />
        <h1 style={{ margin: '26px 0 0', fontSize: 55, lineHeight: 1.06, fontWeight: 800,
          letterSpacing: -1.2, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 72, bottom: 58 }}><Wordmark w={128} /></div>
    </Frame>
  );
}

/* ========================================================================
   05 · RADAR — aeronavegación discreta, anillos de radar + METAR strip
   ===================================================================== */
function Cover05() {
  return (
    <Frame bg={C.navyDeep}>
      {/* radar rings emanating from lower-left */}
      <div style={{ position: 'absolute', left: -260, bottom: -260, width: 900, height: 900, borderRadius: '50%',
        background: 'repeating-radial-gradient(circle, rgba(108,196,199,0.10) 0 1px, transparent 1px 70px)' }}></div>
      <div style={{ position: 'absolute', left: 60, bottom: 60, width: 4, height: 4, borderRadius: '50%',
        background: C.cyan, boxShadow: '0 0 0 6px rgba(108,196,199,0.25)' }}></div>
      <DocCard w={336} style={{ position: 'absolute', right: 80, top: 100 }} />
      <div style={{ position: 'absolute', left: 72, top: 104, width: 600 }}>
        <Kicker />
        <h1 style={{ margin: '26px 0 0', fontSize: 55, lineHeight: 1.06, fontWeight: 800,
          letterSpacing: -1.2, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      {/* METAR-style strip */}
      <div style={{ position: 'absolute', left: 72, bottom: 56, display: 'flex', alignItems: 'center', gap: 14,
        fontFamily: MONO, fontSize: 12.5, letterSpacing: 1, color: C.cyanSoft }}>
        <Wordmark w={112} style={{ marginRight: 4 }} />
        <span style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.18)' }}></span>
        <span>SAEZ</span><span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
        <span>{DATE}</span><span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
        <span>P.G. 348</span>
      </div>
    </Frame>
  );
}

/* ========================================================================
   06 · SELLO — sello grande como marca de agua saliendo del borde
   ===================================================================== */
function Cover06() {
  return (
    <Frame bg={C.navy}>
      <img src={SEAL} alt="" style={{ position: 'absolute', left: -190, top: 150, width: 520, height: 520,
        opacity: 0.10 }} />
      <DocCard w={344} style={{ position: 'absolute', right: 78, top: 102 }} />
      <div style={{ position: 'absolute', left: 78, top: 116, width: 600 }}>
        <Kicker />
        <h1 style={{ margin: '26px 0 0', fontSize: 56, lineHeight: 1.06, fontWeight: 800,
          letterSpacing: -1.2, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 78, bottom: 60, display: 'flex', alignItems: 'center', gap: 16,
        fontFamily: MONO, fontSize: 13, letterSpacing: 1.5, color: C.cyanSoft }}>
        <span style={{ width: 28, height: 3, background: C.cyan }}></span>{DATE}
      </div>
    </Frame>
  );
}

/* ========================================================================
   07 · CLARO EDITORIAL — fondo claro, banda cian, documento con borde
   ===================================================================== */
function Cover07() {
  return (
    <Frame bg={C.bg}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 14, height: 720, background: C.cyan }}></div>
      <DocCard w={332} ring={false} style={{ position: 'absolute', right: 86, top: 98,
        boxShadow: '0 2px 6px rgba(15,28,69,0.10), 0 22px 48px rgba(15,28,69,0.18)' }} />
      <div style={{ position: 'absolute', left: 86, top: 92 }}><Seal size={58} /></div>
      <div style={{ position: 'absolute', left: 86, top: 214, width: 600 }}>
        <Kicker color={C.blue} />
        <h1 style={{ margin: '24px 0 0', fontSize: 54, lineHeight: 1.07, fontWeight: 800,
          letterSpacing: -1.1, color: C.navy, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 86, bottom: 58, fontFamily: MONO, fontSize: 13,
        letterSpacing: 1.5, color: C.blue, fontWeight: 600 }}>ATEPSA · {DATE}</div>
    </Frame>
  );
}

/* ========================================================================
   08 · TÉCNICA MONO — grid de hairlines, índice mono, doc full-bleed
   ===================================================================== */
function Cover08() {
  return (
    <Frame bg={C.navyDeep}>
      <div style={{ position: 'absolute', right: 0, top: 0, width: 470, height: 720, overflow: 'hidden' }}>
        <img src={DOC} alt="documento" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #232b4d 0%, rgba(35,43,77,0) 30%)' }}></div>
        <div style={{ position: 'absolute', inset: 0, outline: '1px solid rgba(108,196,199,0.5)', outlineOffset: -10 }}></div>
      </div>
      {/* hairline grid */}
      <div style={{ position: 'absolute', left: 72, top: 64, right: 510, height: 1, background: 'rgba(255,255,255,0.14)' }}></div>
      <div style={{ position: 'absolute', left: 72, bottom: 64, right: 510, height: 1, background: 'rgba(255,255,255,0.14)' }}></div>
      <div style={{ position: 'absolute', left: 72, top: 86, display: 'flex', justifyContent: 'space-between', width: 686,
        fontFamily: MONO, fontSize: 12.5, letterSpacing: 2, color: C.cyan }}>
        <span>{KICKER}</span><span style={{ color: 'rgba(255,255,255,0.5)' }}>N° 348 / 2026</span>
      </div>
      <div style={{ position: 'absolute', left: 72, top: 188, width: 640 }}>
        <h1 style={{ margin: 0, fontSize: 56, lineHeight: 1.05, fontWeight: 800, letterSpacing: -1.3, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 72, bottom: 80, fontFamily: MONO, fontSize: 12.5, letterSpacing: 2,
        color: 'rgba(255,255,255,0.55)' }}>ATEPSA · {DATE} · CABA</div>
    </Frame>
  );
}

/* ========================================================================
   09 · CREDENCIAL — degradado sutil + horizonte cian, doc inclinado
   ===================================================================== */
function Cover09() {
  return (
    <Frame bg="linear-gradient(135deg, #2E3863 0%, #1c2347 60%, #2E3863 100%)">
      <div style={{ position: 'absolute', left: 0, top: '50%', width: '100%', height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(108,196,199,0.4), transparent)' }}></div>
      <DocCard w={330} tilt={-3.5} style={{ position: 'absolute', right: 92, top: 112 }} />
      <div style={{ position: 'absolute', left: 78, top: 120, width: 600 }}>
        <Kicker />
        <h1 style={{ margin: '26px 0 0', fontSize: 55, lineHeight: 1.06, fontWeight: 800,
          letterSpacing: -1.2, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 78, bottom: 60 }}><Wordmark w={128} /></div>
    </Frame>
  );
}

/* ========================================================================
   10 · MINIMAL — mucho aire, tipografía contenida, doc chico
   ===================================================================== */
function Cover10() {
  return (
    <Frame bg={C.navy}>
      <DocCard w={272} style={{ position: 'absolute', right: 96, top: 150,
        boxShadow: '0 2px 4px rgba(15,28,69,0.10), 0 26px 60px rgba(15,28,69,0.4)' }} />
      <div style={{ position: 'absolute', left: 96, top: 150, width: 560 }}>
        <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 600, letterSpacing: 3.5, color: C.cyan }}>{KICKER}</span>
        <h1 style={{ margin: '30px 0 0', fontSize: 46, lineHeight: 1.12, fontWeight: 700,
          letterSpacing: -0.6, color: 'rgba(255,255,255,0.96)', textWrap: 'pretty' }}>{TITLE}</h1>
        <div style={{ marginTop: 34, width: 44, height: 3, background: C.cyan }}></div>
      </div>
      <div style={{ position: 'absolute', left: 96, bottom: 64, display: 'flex', alignItems: 'center', gap: 16 }}>
        <Wordmark w={116} />
        <span style={{ fontFamily: MONO, fontSize: 12.5, letterSpacing: 1.5, color: 'rgba(255,255,255,0.5)' }}>{DATE}</span>
      </div>
    </Frame>
  );
}

/* ========================================================================
   STACK — 3 hojas apiladas en serie (PDF largo), prolijo
   ===================================================================== */
function StackDoc({ w = 420, style }) {
  const h = Math.round(w * 1118 / 788);
  const sheet = (tx, ty) => ({
    position: 'absolute', left: 0, top: 0, width: w, height: h, background: C.white, borderRadius: 4,
    transform: `translate(${tx}px, ${ty}px)`,
    boxShadow: '0 2px 5px rgba(15,28,69,0.10), 0 22px 46px rgba(15,28,69,0.18)',
    border: '1px solid rgba(15,28,69,0.06)',
  });
  return (
    <div style={{ position: 'absolute', width: w, height: h, ...style }}>
      <div style={sheet(28, 26)}></div>
      <div style={sheet(14, 13)}></div>
      <div style={{ ...sheet(0, 0), overflow: 'hidden' }}>
        <img src={DOC} alt="documento" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }} />
      </div>
    </div>
  );
}

/* ========================================================================
   SEVEN — plantilla del 07 (claro/oscuro · radar/sello), documento grande
   ===================================================================== */
function Seven({ theme = 'light', bg = 'radar', pages = null, stacked = false }) {
  const dark = theme === 'dark';
  const ink = dark ? C.white : C.navy;
  const kick = dark ? C.cyan : C.blue;
  const foot = dark ? C.cyanSoft : C.blue;
  const frameBg = dark ? C.navy : C.bg;
  const docW = stacked ? 420 : 458;
  const docH = Math.round(docW * 1118 / 788);
  return (
    <Frame bg={frameBg}>
      {/* background texture */}
      {bg === 'radar' && (
        <React.Fragment>
          <div style={{ position: 'absolute', left: -300, bottom: -300, width: 1000, height: 1000, borderRadius: '50%',
            background: `repeating-radial-gradient(circle, ${dark ? 'rgba(108,196,199,0.12)' : 'rgba(75,115,172,0.09)'} 0 1px, transparent 1px 72px)` }}></div>
          <div style={{ position: 'absolute', left: 54, bottom: 54, width: 5, height: 5, borderRadius: '50%',
            background: C.cyan, boxShadow: '0 0 0 6px rgba(108,196,199,0.20)' }}></div>
        </React.Fragment>
      )}
      {bg === 'seal' && (
        <img src={SEAL} alt="" style={{ position: 'absolute', left: -180, top: 150, width: 540, height: 540, opacity: dark ? 0.09 : 0.06 }} />
      )}
      {/* cyan band */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 14, height: 720, background: C.cyan }}></div>
      {/* document — grande, casi todo el alto */}
      {stacked
        ? <StackDoc w={docW} style={{ right: 86, top: Math.round((720 - docH - 26) / 2) }} />
        : <DocCard w={docW} ring={false} style={{ position: 'absolute', right: 72, top: Math.round((720 - docH) / 2),
            boxShadow: dark
              ? '0 2px 6px rgba(0,0,0,0.28), 0 30px 64px rgba(0,0,0,0.42)'
              : '0 2px 6px rgba(15,28,69,0.10), 0 28px 56px rgba(15,28,69,0.20)' }} />}
      {/* logo */}
      <div style={{ position: 'absolute', left: 86, top: 84 }}><Seal size={58} /></div>
      {/* text */}
      <div style={{ position: 'absolute', left: 86, top: 208, width: 600 }}>
        <Kicker color={kick} />
        <h1 style={{ margin: '24px 0 0', fontSize: 52, lineHeight: 1.07, fontWeight: 800, letterSpacing: -1.1, color: ink, textWrap: 'pretty' }}>{TITLE}</h1>
        {pages != null && (
          <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 11, fontFamily: MONO,
            fontSize: 13, letterSpacing: 1.6, fontWeight: 600, color: foot }}>
            <span style={{ width: 22, height: 2, background: kick }}></span>PÁGINAS · {pages}
          </div>
        )}
      </div>
      {/* footer */}
      <div style={{ position: 'absolute', left: 86, bottom: 56, fontFamily: MONO, fontSize: 13.5,
        letterSpacing: 1.5, fontWeight: 600, color: foot }}>ATEPSA · {DATE}</div>
    </Frame>
  );
}

const C07_LR = () => <Seven theme="light" bg="radar" />;
const C07_LS = () => <Seven theme="light" bg="seal" />;
const C07_DR = () => <Seven theme="dark" bg="radar" />;
const C07_DS = () => <Seven theme="dark" bg="seal" />;
const C07_STACK = () => <Seven theme="light" bg="radar" stacked pages={3} />;

/* ========================================================================
   SEVEN SPLIT — dos zonas de color (texto / documento), divisor cian
   ===================================================================== */
function SevenSplit() {
  const splitX = 668;
  const docW = 426, docH = Math.round(docW * 1118 / 788);
  return (
    <Frame bg={C.panel}>
      {/* left navy zone + radar */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: splitX, height: 720, background: C.navy, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: -280, bottom: -280, width: 920, height: 920, borderRadius: '50%',
          background: 'repeating-radial-gradient(circle, rgba(108,196,199,0.12) 0 1px, transparent 1px 72px)' }}></div>
        <div style={{ position: 'absolute', left: 54, bottom: 54, width: 5, height: 5, borderRadius: '50%',
          background: C.cyan, boxShadow: '0 0 0 6px rgba(108,196,199,0.20)' }}></div>
      </div>
      {/* cyan divider */}
      <div style={{ position: 'absolute', left: splitX, top: 0, width: 3, height: 720, background: C.cyan }}></div>
      {/* document on the light right panel */}
      <DocCard w={docW} ring={false} style={{ position: 'absolute',
        left: splitX + Math.round((1280 - splitX - docW) / 2), top: Math.round((720 - docH) / 2),
        boxShadow: '0 2px 6px rgba(15,28,69,0.12), 0 26px 54px rgba(15,28,69,0.22)' }} />
      {/* logo */}
      <div style={{ position: 'absolute', left: 64, top: 74 }}><Seal size={58} /></div>
      {/* text */}
      <div style={{ position: 'absolute', left: 64, top: 212, width: 540 }}>
        <Kicker color={C.cyan} />
        <h1 style={{ margin: '24px 0 0', fontSize: 50, lineHeight: 1.08, fontWeight: 800, letterSpacing: -1, color: C.white, textWrap: 'pretty' }}>{TITLE}</h1>
      </div>
      <div style={{ position: 'absolute', left: 64, bottom: 56, fontFamily: MONO, fontSize: 13,
        letterSpacing: 1.5, fontWeight: 600, color: C.cyanSoft }}>ATEPSA · P.G. N° 348 · {DATE}</div>
    </Frame>
  );
}
const C07_SPLIT = () => <SevenSplit />;

Object.assign(window, {
  Cover01, Cover02, Cover03, Cover04, Cover05,
  Cover06, Cover07, Cover08, Cover09, Cover10,
  C07_LR, C07_LS, C07_DR, C07_DS, C07_STACK, C07_SPLIT,
});
