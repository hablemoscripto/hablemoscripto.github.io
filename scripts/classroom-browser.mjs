// Run from the checkout you want to measure. Fixtures are scoped to this
// temporary build. No test identity or query parameters enter the app build.
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_CORE || 'playwright-core'
);
const reader = process.argv.includes('--reader');
const curriculum = process.argv.includes('--curriculum');
const baseline = process.argv.includes('--baseline');
const root = process.cwd();
const output = fs.mkdtempSync(path.join(os.tmpdir(), 'classroom-review-'));
const dist = path.join(output, 'dist');
console.log('Review directory', output);

const fixtures = {
  'contexts/AuthContext.tsx': `
    export const AuthProvider=({children})=>children
    const query=new URLSearchParams(location.search)
    const user={id:query.get('account')||'sample',user_metadata:{full_name:query.get('name')}}
    export const useAuth=()=>({user,loading:false})
  `,
  'components/PaymentModal.tsx': `
    export default function Payment({isOpen,onSuccess}){return isOpen?<button onClick={()=>onSuccess('REFERENCIA-LOCAL')}>Confirmar simulación</button>:null}
  `,
  'contexts/EntitlementsContext.tsx': `
    import {ANONYMOUS_ENTITLEMENTS} from '../services/paymentService'
    export const EntitlementsProvider=({children})=>children
    const entitlements={...ANONYMOUS_ENTITLEMENTS,courseTier:location.search.includes('expert')?'experto':location.search.includes('paid')?'inversor':'free'}
    export const useEntitlements=()=>({entitlements,refresh:()=>Promise.resolve(),status:location.search.includes('checking')?'loading':location.search.includes('unknown')?'unknown':'ready',loading:location.search.includes('checking')})
  `,
  'contexts/ProgressContext.tsx': `
    import {getAllLessonsOrdered,isOptionalLesson} from '../utils/courseUtils'
    export const ProgressProvider=({children})=>children
    const catalog=getAllLessonsOrdered()
    const query=new URLSearchParams(location.search)
    const progress=catalog.filter(l=>!query.has("core")||!isOptionalLesson(l.id)).slice(0,Number(query.get('n'))||0).map(l=>({lessonId:l.id,completed:true,completedAt:'2026-10-10'}))
    const isLessonCompleted=id=>progress.some(p=>p.lessonId===id)
    let fail=query.has('saveerror');
    async function markLessonComplete(lessonId){
     if(fail){fail=false;return false}
     if(!isLessonCompleted(lessonId))progress.push({lessonId,completed:true});
     return true
    }
    export const useProgress=()=>({progress,markLessonComplete,isLessonCompleted,getQuizScore:()=>0,stale:query.has('stale'),
      reload:()=>location.assign('/education?n=3'),status:query.has('slow')?'loading':query.has('error')?'error':'ready',loading:query.has('slow')})
  `,
  'lib/supabase.ts': `
    import {BEGINNER_LEVEL,INTERMEDIATE_LEVEL,ADVANCED_LEVEL} from '../data/levels';
    const levels=[BEGINNER_LEVEL,INTERMEDIATE_LEVEL,ADVANCED_LEVEL].map(l=>({...l,lessons_count:l.stats.lessons,icon_name:'Shield',color:'blue'}))
    const lessons=levels.flatMap(l=>l.modules.flatMap(m=>m.lessons.map(v=>({id:v.id,modules:{level_id:l.id}}))))
    export const supabase={functions:{invoke:async(_, {body:{lessonId}})=>{
     const l=levels.flatMap(l=>l.modules.flatMap(m=>m.lessons)).find(l=>l.id===lessonId)
     return {data:{content:{...l,sections:[{type:'text',title:'Ejemplo local',content:'Actividad de prueba'}],quiz:{questions:[1,2].map(i=>({id:'item'+i,question:'Prueba '+i,options:['Opción correcta','Otra opción'],correctAnswer:'a'}))}}}}
    }},from:name=>({select:()=>name==='user_profiles'?{eq:()=>({single:()=>({data:{is_premium:false}})})}:name==='levels'?{order:()=>({data:levels})}:{data:lessons}})}
  `,
};
if (reader) {
  fixtures['contexts/AuthContext.tsx'] = `
    import {useSyncExternalStore} from 'react'
    export const AuthProvider=({children})=>children
    let user={id:'sample',user_metadata:{}}
    const listeners=new Set()
    window.switchReader=id=>{user={...user,id};listeners.forEach(f=>f())}
    const subscribe=f=>{listeners.add(f);return ()=>listeners.delete(f)}
    export const useAuth=()=>({user:useSyncExternalStore(subscribe,()=>user),loading:false})
  `;
  fixtures['lib/supabase.ts'] = fixtures['lib/supabase.ts'].replace(
    'const l=levels.flatMap',
    'if(!location.search.includes("synthetic"))return {data:{content:await (await fetch("/local/"+lessonId)).json()}}; const l=levels.flatMap'
  );
  fixtures['contexts/ProgressContext.tsx'] = fixtures['contexts/ProgressContext.tsx'].replace(
    'if(fail)',
    "if(query.has('pending')&&!sessionStorage.pending){sessionStorage.pending='yes';await new Promise(()=>{})}if(fail)"
  );
}
const fonts = process.env.CLASSROOM_FONTS;
await build({
  root,
  configFile: false,
  logLevel: 'error',
  build: { outDir: dist },
  plugins: [
    {
      name: 'classroom-fixtures',
      enforce: 'pre',
      load(id) {
        const relative = path.relative(root, id);
        if (relative === 'contexts/GamificationContext.tsx') {
          return (
            fs.readFileSync(id, 'utf8').split('const GamificationContext =')[0] +
            `
        export const GamificationProvider=({children})=>children
        export const useGamification=()=>({xp:0,level:1,streak:0,pendingToasts:[],achievements:[],achievementDefinitions:ACHIEVEMENT_DEFINITIONS})
      `
          );
        }
        return fixtures[relative];
      },
      transformIndexHtml(html) {
        if (!fonts) return html;
        const style = ['Inter', 'Outfit']
          .map(
            (name) =>
              '@font-face{font-family:' +
              name +
              ';src:url(/' +
              name.toLowerCase() +
              '.woff2);font-weight:100 900}'
          )
          .join('');
        return html.replace('<head>', '<head><style>' + style + '</style>');
      },
    },
    react(),
  ],
});
if (fonts)
  for (const name of ['inter.woff2', 'outfit.woff2'])
    fs.copyFileSync(path.join(fonts, name), path.join(dist, name));
if (process.argv.includes('--preview-reader')) {
  const { serveReader } = await import('./reader-preview.mjs');
  const server = serveReader(dist);
  await new Promise((resolve) => server.once('close', resolve));
  process.exit(0);
}
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  if (reader) {
    const { reviewReader } = await import('./reader-browser.mjs');
    await reviewReader({ b, chromium, dist, output });
  } else await Promise.all(
    [390, 1440, 320, 768].map(async (width) => {
      const p = await b.newPage({
        hasTouch: width < 1000,
        viewport: { width, height: width === 1440 ? 900 : width === 768 ? 1024 : 844 },
        serviceWorkers: 'block',
        reducedMotion: 'reduce',
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.route('**/*', (r) => {
        let u = new URL(r.request().url());
        if (u.hostname !== 'classroom.invalid') return r.abort();
        let f = path.join(dist, u.pathname.startsWith('/education') ? 'index.html' : u.pathname);
        return fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort();
      });
      p.setDefaultTimeout(5000);

      const go = async (route) => {
        await p.goto('https://classroom.invalid/education' + route);
        await p.locator('main#contenido').first().waitFor();
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(500);
      };
      const click = (t) => p.getByText(t, { exact: true }).last().click();
      const shot = async (name) => {
        const s = await p.locator('body').innerText();
        fs.writeFileSync(path.join(output, name + width + '.txt'), s);
        const bad = await p.evaluate(() =>
          [...document.querySelectorAll('.learning-desk *, .classroom nav *,#quiz *')]
            .filter(
              (e) =>
                e.clientWidth &&
                e.scrollWidth > e.clientWidth + 3 &&
                e.getBoundingClientRect().right > innerWidth - 40
            )
            .map((e) => e.tagName + ':' + e.className)
            .slice(0, 3)
        );
        if (!baseline) assert.deepEqual(bad, [], name + ' ' + width + ' overflow ' + bad);
        await p.screenshot({ path: path.join(output, name + width + '.png') });
      };
      await p.addInitScript(() => (Math.random = () => 0.32));
      const desk = p.locator('.desk-start');
      const body = () => p.locator('body').innerText();
      if (curriculum) {
        const { checkCurriculum } = await import('./curriculum-browser.mjs');
        await checkCurriculum({ p, width, go, shot, body, click, output });
        await p.evaluate(() => {
          localStorage.clear();
          sessionStorage.clear();
        });
      }
      for (const [name, url] of [
        ['new', ''],
        ['next', '?n=3'],
        ['error', '?error'],
        ['unknown', '?unknown'],
        ['slow', '?slow'],
        ['stale', '?stale&n=3'],
        ['named', '?n=1&name=Carolina'],
        ['long', '?n=13'],
        ['boundary', '?n=20'],
        ['paid', '?paid&n=20'],
      ]) {
        await go(url);
        await shot(name);
        if (baseline) {
          if (name === 'next')
            console.log(
              'Next label',
              width,
              (await p.getByText('Siguiente lección', { exact: true }).first().boundingBox()).y
            );
          continue;
        }
        if (name === 'slow')
          assert((await body()).includes('Consultando tu avance') && !(await desk.count()));
        if (name === 'stale') assert((await body()).includes('Último avance confirmado'));
        if (name === 'paid')
          assert.equal(await p.locator('.outline-heading h2').innerText(), 'Intermedio');

        if (name === 'new' || name === 'next') {
          const rect = await desk.boundingBox();
          assert(rect.y + rect.height < p.viewportSize().height);
          console.log(name, width, Math.round(rect.y), Math.round(rect.height));
        }
        if (name === 'new') {
          assert.equal(await desk.getAttribute('href'), '/education/lesson/1');
          await p.getByLabel('Abrir asistente IA').click();
          await p.waitForTimeout(120);
          await p.keyboard.press('Escape');
          assert.equal(
            await p.evaluate(() => document.activeElement.getAttribute('aria-label')),
            'Abrir asistente IA'
          );
          await p.keyboard.press('Control+k');
          await p.locator('input[aria-label="Buscar lecciones"]').waitFor();
          await p.keyboard.press('Escape');
          if (!baseline) await p.getByRole('dialog').waitFor({ state: 'detached' });
        }
        if (name === 'boundary') {
          await click('Ver mi certificado');
          await p.getByRole('dialog').waitFor();
          await p.waitForTimeout(350);
          await shot('certificate');
          await p.keyboard.press('Escape');
        }
        if (name === 'new' && width < 1000) {
          const menu = p.getByRole('button', { name: 'Abrir menú' });
          await menu.tap();
          await p.waitForFunction(() => document.activeElement.id === 'education-mobile-menu');
          await p.keyboard.press('Shift+Tab');
          await p.keyboard.press('Tab');
          assert(
            await p.evaluate(() => !!document.activeElement.closest('#education-mobile-menu'))
          );
          await p.keyboard.press('Escape');
          await p.waitForTimeout(220);
        }
        if (name === 'next') {
          assert.equal(await desk.getAttribute('href'), '/education/lesson/4');
          const review = p.locator('.review-button');
          if (width < 1000) await review.tap();
          else {
            await review.focus();
            await p.keyboard.press('Enter');
          }
          await p.locator('#daily-question').waitFor();
          await shot('practice');
        }
        if (name === 'error') {
          assert(!/0%|0 de 20|Empezar la lección/.test(await body()));
          await p.getByRole('button', { name: 'Mi progreso' }).first().click();
          await p.getByText('Tu progreso', { exact: true }).waitFor();
          assert(!/0%/.test(await body()));
          await p.keyboard.press('Escape');
          await p.waitForTimeout(350);
          await click('Reintentar');
          await desk.waitFor();
        }
        if (name === 'unknown') assert(!/Desbloquear|Comprar ahora/.test(await body()));
      }
      if (baseline) {
        await go('/lesson/1');
        await click('Comenzar Quiz');
        await click('La doble coincidencia de deseos');
        await click('Siguiente');
        await p.waitForTimeout(300);
        await p.reload();
        await p.waitForTimeout(800);
        await shot('restore');
        console.log(
          'Quiz heading',
          width,
          (await p.getByText('Verifica tu conocimiento', { exact: true }).boundingBox()).y
        );
        await go('');
        await shot('draft');
        assert.deepEqual(errors, []);
        return;
      }
      await go('/lesson/1#seccion-1');
      await p.waitForTimeout(500);
      await go('');
      await shot('reading');
      console.log('reading', width, await desk.getAttribute('href'));
      assert.equal(await desk.getAttribute('href'), '/education/lesson/1#seccion-1');
      await desk.click();
      await p.waitForTimeout(900);
      await click('Comenzar Quiz');
      await p.waitForTimeout(500);
      assert(p.url().endsWith('#quiz'));
      await go('');
      await shot('empty');
      assert(!(await body()).includes('Retomar el quiz'));
      await go('/lesson/1#quiz');
      await click('La doble coincidencia de deseos');
      await click('Siguiente');
      await p.waitForTimeout(300);
      await p.reload();
      await p.waitForTimeout(800);
      await shot('restore');
      const restored = async () =>
        assert(
          await p.evaluate(
            () =>
              document.activeElement.id === 'quiz' &&
              document.querySelector('#quiz').getBoundingClientRect().top >= 0 &&
              document.querySelector('#quiz').getBoundingClientRect().top < innerHeight / 2 &&
              document.body.innerText.includes('Pregunta 2 de 9')
          )
        );
      await restored();
      await go('/lesson/1');
      await restored();
      await go('');
      await shot('draft');
      assert((await body()).includes('Pregunta 2 de 9'));
      await desk.focus();
      await p.keyboard.press('Enter');
      await p.waitForTimeout(1100);
      await restored();
      await p.getByRole('button', { name: 'Ir a la pregunta 1', exact: true }).click();
      await p.waitForTimeout(200);
      await shot('answer');
      assert.equal(await p.locator('#quiz [role=radio][aria-checked=true]').count(), 1);
      await go('?account=other');
      await shot('other');
      assert((await body()).includes('Empezar la lección'));
      await go('/lesson/1#seccion-0');
      await shot('section');
      assert.equal(await p.evaluate(() => document.activeElement.id), 'seccion-0');
      await p.evaluate(() => {
        sessionStorage.clear();
      });
      await go('/lesson/1');
      assert(!(await body()).includes('Pregunta 2 de 9'));
      await go('/lesson/1#quiz');
      await p.evaluate(() => {
        Storage.prototype.setItem = () => {
          throw new Error('storage unavailable');
        };
      });
      await click('La doble coincidencia de deseos');
      await p.waitForTimeout(250);
      assert((await body()).includes('No pudimos guardar tus respuestas'));
      await go('?n=3');
      await p.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await p.waitForTimeout(200);
      await shot('text200');
      assert.deepEqual(errors, []);
      console.log('PASS', width);
    })
  );
} finally {
  await b.close();
}
