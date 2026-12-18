'use strict';
(() => {
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 // The fixed header's actual height sets the viewport budget for the portfolio.
 const header=document.querySelector('.site-header');
 const syncHeader=()=>document.documentElement.style.setProperty('--portfolio-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');
 if(header){syncHeader();if('ResizeObserver' in window)new ResizeObserver(syncHeader).observe(header);window.addEventListener('resize',syncHeader,{passive:true});}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const credentials=$('.hero-credentials');
 const runCounters=()=>{
   credentials.classList.add('credentials-live');
   if(reduced.matches)return;
   $$('[data-count]').forEach((el,i)=>{
     const target=Number(el.dataset.count),duration=1350+i*270;
     const start=performance.now()+i*170; el.textContent='0';
     const tick=now=>{
       const t=Math.min(1,Math.max(0,(now-start)/duration));
       el.textContent=String(Math.round(target*(1-Math.pow(1-t,3))));
       if(t<1)requestAnimationFrame(tick);
     };
     requestAnimationFrame(tick);
   });
 };
 if(credentials){if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();runCounters();}},{threshold:.35});observer.observe(credentials);}else runCounters();}
 const notes=[['Красота в пропорциях','Свободные проходы и правильный масштаб мебели создают ощущение простора'],['Ритм в интерьере','Повторение форм и оттенков объединяет даже разные по характеру предметы'],['Пространство на вырост','Гибкая расстановка позволяет адаптировать комнату к новым привычкам']];
 const notebook=$('.design-notebook');let noteIndex=0;
 if(notebook){const choose=i=>{noteIndex=i;notebook.dataset.note=String(i);$('#notebook-title').textContent=notes[i][0];$('#notebook-note').textContent=notes[i][1];$$('[data-notebook]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.notebook===i)));};$$('[data-notebook]').forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.notebook)));if(!reduced.matches)setInterval(()=>{if(!document.hidden&&!notebook.matches(':hover,:focus-within')&&notebook.getBoundingClientRect().bottom>0)choose((noteIndex+1)%notes.length);},6500);}
 // Center the map beneath the visible statistics, not the empty grid space.
 const eduBlock=document.querySelector('.education-mini');
 const eduStats=eduBlock?.querySelector('.education-numbers');
 if(eduStats){
  const alignMap=()=>{
   const start=eduStats.getBoundingClientRect().left;
   const text=[...eduStats.querySelectorAll('strong,span')];
   const right=Math.max(start,...text.map(el=>el.getBoundingClientRect().right));
   const width=Math.min(eduStats.clientWidth,right-start);
   if(width>0)eduBlock.style.setProperty('--education-map-width',width+'px');
  };
  alignMap();
  if('ResizeObserver' in window){const observer=new ResizeObserver(alignMap);observer.observe(eduStats);eduStats.querySelectorAll('strong,span').forEach(el=>observer.observe(el));}
  window.addEventListener('resize',alignMap,{passive:true});
  document.fonts?.ready.then(alignMap);
 }
 const examples={
  "living": {
    "kind": "Гостиная · Современная классика",
    "title": "Мягкая классика",
    "copy": "В основе проекта - спокойная симметрия, мягкие формы и свободные проходы. Светлая мебель сочетается с орехом, оливковыми акцентами и тёплым светом, создавая уютную зону отдыха",
    "labels": [
      "Планировка",
      "Материалы",
      "Свет"
    ],
    "insights": [
      "Мебель объединена вокруг журнального стола, а проходы остаются свободными",
      "Сочетание рельефной обивки, древесины и матовых панелей придаёт интерьеру глубину",
      "Люстра задаёт центр композиции, торшер и подсветка полок создают мягкие вечерние сценарии"
    ],
    "palette": "Молочный · Орех · Бежевый · Оливковый",
    "colors": [
      "#e5d6c7",
      "url('textures/wood.webp')",
      "#b69d83",
      "#77816c"
    ],
    "points": [
      {
        "x": 24,
        "y": 89,
        "title": "Диван",
        "category": "Мебель",
        "material": "Светлая ткань с рельефной фактурой",
        "description": "Округлые линии и низкий профиль смягчают композицию гостиной",
        "sample": "url('textures/boucle.webp')"
      },
      {
        "x": 33,
        "y": 34,
        "title": "Открытые полки",
        "category": "Хранение",
        "material": "Тёплая древесная отделка",
        "description": "Встроенная ниша объединяет хранение, декор и книги в единую композицию",
        "sample": "url('textures/wood.webp')"
      },
      {
        "x": 61,
        "y": 48,
        "title": "Медиазона",
        "category": "Композиция",
        "material": "Матовые панели в тёплом сером оттенке",
        "description": "Тёмный экран уравновешен симметричным панельным обрамлением",
        "sample": "#b8a38e"
      },
      {
        "x": 55,
        "y": 20,
        "title": "Люстра",
        "category": "Освещение",
        "material": "Рифлёное стекло и тёплый металл",
        "description": "Круглая форма перекликается с журнальным столом и смягчает прямые архитектурные линии",
        "sample": "#e2c5a0"
      },
      {
        "x": 22,
        "y": 72,
        "title": "Декоративные подушки",
        "category": "Текстиль",
        "material": "Оливковая и бежевая ткань",
        "description": "Небольшие цветовые акценты оживляют нейтральную палитру",
        "sample": "#77816c"
      },
      {
        "x": 62,
        "y": 85,
        "title": "Журнальный стол",
        "category": "Мебель",
        "material": "Каменная поверхность",
        "description": "Скруглённая столешница связывает диван и кресло в общий ансамбль",
        "sample": "url('textures/stone.webp')"
      },
      {
        "x": 89,
        "y": 69,
        "title": "Акцентное кресло",
        "category": "Мебель",
        "material": "Оливковая бархатистая обивка",
        "description": "Глубокий оттенок подчёркивает мягкость формы и создаёт дополнительное место для отдыха",
        "sample": "#5f6143"
      },
      {
        "x": 84,
        "y": 49,
        "title": "Торшер",
        "category": "Освещение",
        "material": "Светлый тканевый абажур",
        "description": "Локальный рассеянный свет позволяет читать вечером, не включая всю группу светильников",
        "sample": "#dbcbad"
      },
      {
        "x": 10,
        "y": 45,
        "title": "Панорамное окно",
        "category": "Естественный свет",
        "material": "Стекло и лёгкие нейтральные шторы",
        "description": "Дневной свет подчёркивает тактильность мебели и раскрывает оттенки материалов",
        "sample": "#e2ddd0"
      },
      {
        "x": 78,
        "y": 32,
        "title": "Стеновые панели",
        "category": "Отделка",
        "material": "Матовая окрашенная поверхность",
        "description": "Вертикальные линии добавляют высоту и объединяют весь фронт медиазоны",
        "sample": "#a69b88"
      }
    ],
    "before": "project-living-before.webp",
    "after": "project-living-after.webp"
  },
  "kitchen": {
    "kind": "Кухня · Современный контраст",
    "title": "Выразительная геометрия",
    "copy": "Кухня построена вокруг просторного каменного острова, где удобно готовить и общаться. Высокие деревянные фасады скрывают хранение, а встроенная техника и подсветка поддерживают чистую геометрию",
    "labels": [
      "Эргономика",
      "Материалы",
      "Свет"
    ],
    "insights": [
      "Остров формирует рабочую зону и место для завтрака, а проходы обеспечивают доступ к технике",
      "Тёмное дерево, светлый камень и мягкая обивка создают выразительный, но тёплый контраст",
      "Свет под навесными шкафами освещает рабочую поверхность, а потолочные светильники дополняют общий свет"
    ],
    "palette": "Тёмное дерево · Камень · Сталь · Дуб",
    "colors": [
      "url('textures/wood.webp')",
      "url('textures/marble.webp')",
      "#a4a5a3",
      "url('textures/wood.webp')"
    ],
    "points": [
      {
        "x": 45,
        "y": 66,
        "title": "Каменный остров",
        "category": "Рабочая зона",
        "material": "Светлый камень с крупными прожилками",
        "description": "Монолитная форма становится центральным элементом и добавляет рабочую поверхность",
        "sample": "url('textures/marble.webp')"
      },
      {
        "x": 53,
        "y": 25,
        "title": "Верхние фасады",
        "category": "Хранение",
        "material": "Тёмное дерево",
        "description": "Высокие цельные фасады делают рабочую зону спокойной и визуально упорядоченной",
        "sample": "url('textures/wood.webp')"
      },
      {
        "x": 16,
        "y": 46,
        "title": "Холодильник",
        "category": "Техника",
        "material": "Металлическая поверхность",
        "description": "Прибор встроен в общую линию высоких шкафов без лишних визуальных разрывов",
        "sample": "#969999"
      },
      {
        "x": 54,
        "y": 49,
        "title": "Фартук",
        "category": "Отделка",
        "material": "Светлый камень",
        "description": "Непрерывный рисунок камня связывает фартук с островом и подчёркивается локальным светом",
        "sample": "url('textures/marble.webp')"
      },
      {
        "x": 88,
        "y": 92,
        "title": "Напольное покрытие",
        "category": "Отделка",
        "material": "Тёплый древесный рисунок",
        "description": "Дерево смягчает строгие линии фасадов и поддерживает уютную палитру",
        "sample": "url('textures/wood.webp')"
      },
      {
        "x": 28,
        "y": 79,
        "title": "Барное кресло",
        "category": "Мебель",
        "material": "Светлая мягкая обивка и дерево",
        "description": "Компактная мебель создаёт удобное место для завтрака у острова",
        "sample": "url('textures/boucle.webp')"
      },
      {
        "x": 90,
        "y": 58,
        "title": "Мойка",
        "category": "Рабочая зона",
        "material": "Металл и каменная столешница",
        "description": "Мойка у окна получает естественное освещение и остаётся частью единой рабочей линии",
        "sample": "#a4a5a3"
      },
      {
        "x": 91,
        "y": 30,
        "title": "Окно",
        "category": "Естественный свет",
        "material": "Прозрачное стекло",
        "description": "Дневной свет из окна поддерживает рабочие сценарии кухни",
        "sample": "#e1dfd3"
      },
      {
        "x": 68,
        "y": 60,
        "title": "Столешница",
        "category": "Отделка",
        "material": "Светлый камень",
        "description": "Непрерывная рабочая поверхность обеспечивает удобство приготовления пищи",
        "sample": "url('textures/marble.webp')"
      },
      {
        "x": 68,
        "y": 8,
        "title": "Потолочный свет",
        "category": "Освещение",
        "material": "Встроенные светильники",
        "description": "Лаконичное точечное освещение дополняет подсветку рабочих зон",
        "sample": "#f4e6cf"
      }
    ],
    "before": "project-kitchen-before.webp",
    "after": "project-kitchen-after.webp"
  },
  "bedroom": {
    "kind": "Спальня · Мягкий минимализм",
    "title": "Тихий уют",
    "copy": "Спальня организована симметрично вокруг мягкой кровати и панели изголовья. Тёплые нейтральные оттенки, натуральные ткани и локальный свет создают спокойную обстановку для отдыха",
    "labels": [
      "Композиция",
      "Фактуры",
      "Свет"
    ],
    "insights": [
      "Кровать располагается на центральной оси, а тумбы и банкетка дополняют функциональные зоны",
      "Мягкие ткани, древесина и спокойные оттенки стен формируют тактильную, камерную атмосферу",
      "Парные подвесные светильники дают направленный свет у кровати и оставляют тумбы свободными"
    ],
    "palette": "Молочный · Тёплый серый · Оливковый · Латунь",
    "colors": [
      "#eee5d8",
      "#b8aea0",
      "#79816b",
      "#b3946e"
    ],
    "points": [
      {
        "x": 49,
        "y": 68,
        "title": "Кровать",
        "category": "Мебель",
        "material": "Светлая тканевая обивка",
        "description": "Мягкие линии и спокойные оттенки делают кровать центром композиции",
        "sample": "url('textures/linen.webp')"
      },
      {
        "x": 52,
        "y": 85,
        "title": "Банкетка",
        "category": "Мебель",
        "material": "Рельефная мягкая ткань",
        "description": "Банкетка создаёт удобное место у изножья, не перегружая спальню",
        "sample": "url('textures/boucle.webp')"
      },
      {
        "x": 29,
        "y": 42,
        "title": "Подвесной светильник",
        "category": "Освещение",
        "material": "Тёплый металл",
        "description": "Парные подвесы освобождают поверхность тумб и формируют локальные световые зоны",
        "sample": "#bba179"
      },
      {
        "x": 94,
        "y": 48,
        "title": "Зеркало",
        "category": "Декор",
        "material": "Зеркальное стекло",
        "description": "Отражение света и пространства добавляет глубину спокойной композиции",
        "sample": "#aeb5b6"
      },
      {
        "x": 53,
        "y": 23,
        "title": "Панель изголовья",
        "category": "Отделка",
        "material": "Матовая текстильная фактура",
        "description": "Высокие вертикальные панели подчёркивают центральную ось кровати",
        "sample": "#b8aea2"
      },
      {
        "x": 27,
        "y": 68,
        "title": "Прикроватная тумба",
        "category": "Хранение",
        "material": "Ореховая отделка",
        "description": "Закрытые ящики помогают сохранять порядок и оставляют нужные мелочи под рукой",
        "sample": "url('textures/wood.webp')"
      },
      {
        "x": 17,
        "y": 38,
        "title": "Шторы",
        "category": "Текстиль",
        "material": "Плотная нейтральная ткань",
        "description": "Ткань от потолка до пола мягко обрамляет окно и помогает регулировать свет",
        "sample": "url('textures/linen.webp')"
      },
      {
        "x": 52,
        "y": 53,
        "title": "Подушки",
        "category": "Текстиль",
        "material": "Оливковая ткань",
        "description": "Приглушённый оттенок добавляет глубину и связывает текстильную композицию",
        "sample": "#79816b"
      },
      {
        "x": 20,
        "y": 91,
        "title": "Ковёр",
        "category": "Текстиль",
        "material": "Плетёная натуральная фактура",
        "description": "Ковёр выделяет зону кровати и делает пространство теплее визуально",
        "sample": "url('textures/wool.webp')"
      },
      {
        "x": 88,
        "y": 89,
        "title": "Пол",
        "category": "Отделка",
        "material": "Натуральный древесный рисунок",
        "description": "Тёплый тон пола гармонирует с деревянными тумбами и мягкой отделкой",
        "sample": "url('textures/wood.webp')"
      }
    ],
    "before": "project-bedroom-before.webp",
    "after": "project-bedroom-after.webp"
  },
  "bathroom": {
    "kind": "Ванная · Современный спа-интерьер",
    "title": "Домашний спа",
    "copy": "Ванная разделена на сухую зону с подвесной тумбой и душевую за прозрачной перегородкой. Крупноформатный камень, тёмное дерево и лаконичная сантехника создают спокойный интерьер с ощущением домашнего спа",
    "labels": [
      "Эргономика",
      "Материалы",
      "Свет"
    ],
    "insights": [
      "Стеклянная перегородка отделяет душ, сохраняя обзор и естественный свет",
      "Каменная отделка гармонирует с древесиной и молочным оттенком сантехники",
      "Окно даёт мягкий дневной свет, раскрывающий рисунок отделки"
    ],
    "palette": "Тёплый камень · Молочный · Орех · Стекло",
    "colors": [
      "url('textures/stone.webp')",
      "#f2eee6",
      "url('textures/wood.webp')",
      "#b5c1bf"
    ],
    "points": [
      {
        "x": 22,
        "y": 87,
        "title": "Подвесная тумба",
        "category": "Хранение",
        "material": "Тёмная древесная отделка",
        "description": "Подвесной объём обеспечивает место для хранения и облегчает уборку пола",
        "sample": "url('textures/wood.webp')"
      },
      {
        "x": 11,
        "y": 27,
        "title": "Овальное зеркало",
        "category": "Декор",
        "material": "Зеркальное стекло",
        "description": "Плавная форма смягчает геометрию каменных панелей и отражает свет",
        "sample": "#c7d2ce"
      },
      {
        "x": 17,
        "y": 65,
        "title": "Накладная раковина",
        "category": "Сантехника",
        "material": "Матовая светлая поверхность",
        "description": "Округлая чаша создаёт мягкий акцент на прямой линии столешницы",
        "sample": "#e4d6bd"
      },
      {
        "x": 77,
        "y": 56,
        "title": "Душевая перегородка",
        "category": "Зонирование",
        "material": "Прозрачное стекло",
        "description": "Стеклянная плоскость отделяет мокрую зону, сохраняя ощущение единого пространства",
        "sample": "#b7c4c2"
      },
      {
        "x": 61,
        "y": 90,
        "title": "Напольная плитка",
        "category": "Отделка",
        "material": "Каменный рисунок",
        "description": "Крупный рисунок объединяет сухую и мокрую зоны",
        "sample": "url('textures/stone.webp')"
      },
      {
        "x": 46,
        "y": 30,
        "title": "Окно",
        "category": "Естественный свет",
        "material": "Прозрачное стекло",
        "description": "Дневное освещение поддерживает лёгкость интерьера и раскрывает фактуру камня",
        "sample": "#d8d6c2"
      },
      {
        "x": 86,
        "y": 17,
        "title": "Верхний душ",
        "category": "Сантехника",
        "material": "Тёплый металл",
        "description": "Лаконичная форма поддерживает спокойный характер душевой зоны",
        "sample": "#a78e65"
      },
      {
        "x": 61,
        "y": 40,
        "title": "Облицовка стен",
        "category": "Отделка",
        "material": "Крупноформатный камень",
        "description": "Минимальное количество швов подчёркивает цельность поверхности",
        "sample": "url('textures/stone.webp')"
      },
      {
        "x": 14,
        "y": 53,
        "title": "Смеситель",
        "category": "Сантехника",
        "material": "Металлическая отделка",
        "description": "Настенный смеситель оставляет свободной поверхность столешницы",
        "sample": "#998366"
      },
      {
        "x": 87,
        "y": 43,
        "title": "Душевая ниша",
        "category": "Хранение",
        "material": "Каменная отделка",
        "description": "Ниша в стене заменяет отдельные полки и сохраняет лаконичность душевой",
        "sample": "url('textures/stone.webp')"
      }
    ],
    "before": "project-bathroom-before.webp",
    "after": "project-bathroom-after.webp"
  }
};
 const section=$('#about'),compare=$('#interior-compare'),range=$('#compare-reveal'),pins=$('#portfolio-hotspots'),detail=$('#portfolio-detail');
 const before=compare.querySelector('.compare-before'),after=compare.querySelector('.compare-after');
 const inspect=$('#inspect-interior'),overview=$('#project-overview'),instruction=$('#compare-instruction');
 let currentExample='living',selectedPoint=0,detailsOpen=false,previousReveal=50,pointer=null,startX=0,startY=0,dragging=false;
 const positions={living:50,kitchen:50,bedroom:50,bathroom:50};
 const preloadedProjects=Object.values(examples).flatMap(c=>[c.before,c.after]).map(src=>{const img=new Image();img.src=window.mariaAsset?.(src)||src;img.decode?.().catch(()=>{});return img;});
 function setReveal(v){range.value=Math.max(0,Math.min(100,Math.round(Number(v))));compare.style.setProperty('--reveal',range.value+'%');range.setAttribute('aria-valuetext','Готовый интерьер: '+range.value+'%');if(!detailsOpen)positions[currentExample]=Number(range.value);}
 function showPoint(i){
  const points=examples[currentExample].points;i=(i+points.length)%points.length;const p=points[i];
  $('#detail-number').textContent=(i+1)+' / '+points.length;
  $('#detail-category').textContent=p.category;$('#detail-title').textContent=p.title;$('#detail-material').textContent=p.material;$('#detail-description').textContent=p.description;
  $('#detail-swatch').style.setProperty('--swatch',p.sample);
  [...pins.children].forEach((b,j)=>{b.classList.toggle('is-hot',i===j);b.setAttribute('aria-pressed',String(j===i));});
 }
 function selectPoint(i){const count=examples[currentExample].points.length;selectedPoint=(i+count)%count;showPoint(selectedPoint);}
 function mountPoints(){
  pins.replaceChildren(...examples[currentExample].points.map((p,i)=>{
   const b=document.createElement('button');b.type='button';b.className='portfolio-pin';b.style.setProperty('--x',p.x+'%');b.style.setProperty('--y',p.y+'%');
   b.dataset.tipSide=p.x>76?'left':(p.x<25?'right':'center');if(p.y<19)b.dataset.tipBelow='true';
   b.setAttribute('aria-label',p.title+': '+p.material);b.setAttribute('aria-pressed','false');
   const num=document.createElement('span');num.className='pin-dot';num.textContent=i+1;
   const tip=document.createElement('span');tip.className='pin-tooltip';tip.textContent=p.title;tip.setAttribute('aria-hidden','true');b.append(num,tip);
   b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')showPoint(i);});
   b.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')showPoint(selectedPoint);});
   b.addEventListener('focus',()=>showPoint(i));b.addEventListener('blur',()=>showPoint(selectedPoint));
   b.addEventListener('click',()=>selectPoint(i));return b;
  }));selectedPoint=0;showPoint(0);
 }
 function setDetails(open){
  if(open===detailsOpen)return;
  if(open)previousReveal=Number(range.value);
  detailsOpen=open;compare.classList.toggle('details-open',open);
  pins.hidden=!open;detail.hidden=!open;overview.hidden=open;range.disabled=open;
  inspect.setAttribute('aria-pressed',String(open));inspect.textContent=open?'Вернуться к сравнению':'Изучить '+examples[currentExample].points.length+' деталей';
  instruction.textContent=open?'Выберите любую из '+examples[currentExample].points.length+' точек на фото':'Перетащите разделитель';
  setReveal(open?100:previousReveal);
 }
 function setFocus(i){const c=examples[currentExample];$('#example-insight').textContent=c.insights[i];$$('[data-focus]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
 function selectExample(key){
  if(!examples[key])return;
  currentExample=key;const c=examples[key];if(detailsOpen)previousReveal=positions[key];
  $$('[data-example]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.example===key)));
  before.src=window.mariaAsset?.(c.before)||c.before;after.src=window.mariaAsset?.(c.after)||c.after;before.alt=c.kind+' - до';after.alt=c.kind+' - после';
  $('#example-kind').textContent=c.kind;$('#example-title').textContent=c.title;$('#example-copy').textContent=c.copy;
  $('#example-palette').textContent=c.palette;$$('#example-materials span').forEach((el,i)=>el.style.setProperty('--material',c.colors[i]));
  $$('[data-focus]').forEach((b,i)=>b.textContent=c.labels[i]);
  mountPoints();setFocus(0);setReveal(detailsOpen?100:positions[key]);
  inspect.textContent=detailsOpen?'Вернуться к сравнению':'Изучить '+c.points.length+' деталей';
  instruction.textContent=detailsOpen?'Выберите любую из '+c.points.length+' точек на фото':'Перетащите разделитель';
 }
 function setFromPointer(e){const rect=compare.getBoundingClientRect();setReveal(100*(rect.right-e.clientX)/rect.width);}
 range.addEventListener('input',()=>setReveal(range.value));
 $$('[data-compare]').forEach(b=>b.addEventListener('click',()=>{if(detailsOpen)setDetails(false);setReveal(b.dataset.compare);}));
 compare.addEventListener('pointerdown',e=>{if(detailsOpen||e.target.closest('button')||(e.button!==0&&e.pointerType==='mouse'))return;pointer=e.pointerId;startX=e.clientX;startY=e.clientY;dragging=e.pointerType==='mouse';compare.setPointerCapture(pointer);if(dragging)setFromPointer(e);});
 compare.addEventListener('pointermove',e=>{if(pointer!==e.pointerId||detailsOpen)return;if(!dragging&&Math.abs(e.clientX-startX)>6&&Math.abs(e.clientX-startX)>Math.abs(e.clientY-startY))dragging=true;if(dragging)setFromPointer(e);});
 compare.addEventListener('pointerup',e=>{if(pointer!==e.pointerId)return;if(dragging||Math.abs(e.clientY-startY)<8)setFromPointer(e);pointer=null;dragging=false;if(e.pointerType==='mouse')range.focus({preventScroll:true});});
 compare.addEventListener('pointercancel',()=>{pointer=null;dragging=false;});
 $$('[data-example]').forEach(b=>b.addEventListener('click',()=>selectExample(b.dataset.example)));
 $$('[data-focus]').forEach(b=>b.addEventListener('click',()=>setFocus(Number(b.dataset.focus))));
 inspect.addEventListener('click',()=>setDetails(!detailsOpen));
 $('#detail-prev').addEventListener('click',()=>selectPoint(selectedPoint-1));$('#detail-next').addEventListener('click',()=>selectPoint(selectedPoint+1));
 selectExample('living');

 const app=$('.application-panel');if(app){if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){app.classList.add('application-awake');obs.disconnect();}},{threshold:.28});obs.observe(app);}else app.classList.add('application-awake');}

 const expand=$('#studio-expand'),studio=$('#interior-studio');
 if(expand&&studio){
   const close=()=>{studio.classList.remove('studio-expanded');expand.setAttribute('aria-pressed','false');expand.textContent='На весь экран';};
   const sync=()=>{if(document.fullscreenElement===studio){expand.setAttribute('aria-pressed','true');expand.textContent='Свернуть';}else close();};
   document.addEventListener('fullscreenchange',sync);
   expand.addEventListener('click',async()=>{if(document.fullscreenElement===studio){await document.exitFullscreen();return;}if(studio.classList.contains('studio-expanded')){close();return;}
     if(studio.requestFullscreen){try{await studio.requestFullscreen();return;}catch{}}
     studio.classList.add('studio-expanded');expand.setAttribute('aria-pressed','true');expand.textContent='Свернуть';
   });
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&studio.classList.contains('studio-expanded'))close();});
 }
 // Each service explains a concrete output; illustrations stay still.
 const serviceResults={
  plan:'Результат: согласованная схема организации пространства, учитывающая потребности семьи и исходные ограничения.',
  materials:'Результат: согласованная палитра отделочных материалов, оттенков и фактур, которую можно использовать при подборе образцов.',
  furniture:'Результат: согласованная мебельная композиция с ориентирами по габаритам, назначению и материалам предметов.',
  light:'Результат: концепция общего, рабочего и акцентного света с несколькими сценариями использования помещения.',
  decor:'Результат: визуальное представление согласованной концепции до начала ремонта.'
 };
 document.addEventListener('maria-service',e=>{
   const key=e.detail.key,area=$('#service-interaction'),opts=$('#service-options'),insight=$('#service-insight');
   area.hidden=true;opts.replaceChildren();insight.textContent=serviceResults[key]||'';
   $('.service-preview').dataset.service=key;$('.service-preview').dataset.lightPreview='warm';
 });
 $$('#service-demo button').forEach(b=>b.addEventListener('click',()=>{$('.service-preview').dataset.lightPreview=b.dataset.lightMode;}));
 // Open the existing detail modal with either the card itself or its button.
 $$('.work-card').forEach(card=>{
   const trigger=card.querySelector('.work-open');
   card.addEventListener('click',e=>{if(!e.target.closest('button,a'))trigger.click();});
 });
})();
