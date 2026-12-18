'use strict';

// Открытие мобильного меню
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.site-nav');
const compactLayout = matchMedia('(max-width:1100px), (max-width:1366px) and (hover:none) and (pointer:coarse)');
menuToggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});
function closeMenu(){
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Открыть меню');
}
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
compactLayout.addEventListener?.('change',closeMenu);
document.addEventListener('pointerdown',e=>{
  if(compactLayout.matches && menu.classList.contains('open') && !menu.contains(e.target) && !menuToggle.contains(e.target))closeMenu();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();menuToggle.focus({preventScroll:true});}
});

// Сортировка карточек достижений
const filterButtons = document.querySelectorAll('.filter');
const workCards = document.querySelectorAll('.work-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(other => {
    const active = other === button;
    other.classList.toggle('active', active);
    other.setAttribute('aria-pressed', String(active));
  });
  workCards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

// Содержание открывающихся карточек
const works = [
  ["Гран-при интерьерного конкурса", "В 2025 году моя концепция «Тихая гармония» получила Гран-при конкурса интерьерных проектов. Я разработала функциональную планировку квартиры, подобрала отделку, мебель и освещение, подготовила визуализации и представила проект жюри. Главной задачей было создать спокойное пространство, в котором каждый квадратный метр работает на комфорт.", "project-winning-plan.webp", "https://www.pexels.com/photo/gold-trophy-in-close-up-photography-6532362/"],
  ["32 авторских дизайн-проекта", "В портфолио собраны 32 проекта жилых пространств: от компактных студий до загородных домов. В каждом проекте я продумываю планировку, формирую общую концепцию, подбираю материалы и свет. Особенно люблю задачи, где нужно найти нестандартное решение для небольшого помещения.", "design-projects-house-modal.webp", ""],
  ["14 реализованных интерьеров", "Четырнадцать проектов уже воплощены в жизнь. Это квартиры, спальни, кухни-гостиные и отдельные функциональные зоны. Самый приятный этап работы для меня, когда готовый интерьер начинает жить: мебель встаёт на место, включается свет и появляется та атмосфера, ради которой всё задумывалось.", "realized-interior-kitchen.webp", ""],
  ["Интерьер в профильном журнале", "Моя работа попала в подборку интерьерного издания. В материале рассказали о проекте современной квартиры, его цветовой палитре и решениях для удобного хранения. Публикация стала важной возможностью показать свой подход широкой аудитории.", "magazine-feature.webp", "https://www.pexels.com/photo/hands-holding-magazine-5418515/"],
  ["Победа в конкурсе 3D-визуализаций", "В 2026 году моя визуализация спальни победила в профессиональной номинации. Для этого проекта я особенно тщательно работала с естественным освещением, фактурами и реалистичными оттенками материалов, чтобы изображения передавали атмосферу будущего интерьера.", "bedroom-visualization.webp", "https://www.pexels.com/photo/modern-apartment-interior-with-bed-near-glass-door-to-kitchen-6444969/"],
  ["Приглашённый спикер на дизайн-форуме", "На дизайн-форуме я выступила с презентацией о том, как сделать современный интерьер уютным и практичным. Показала примеры планировочных решений, рассказала о работе с освещением и о деталях, которые помогают связать разные зоны квартиры в единое пространство.", "design-forum-photo.webp", ""]
];
const dialog = document.querySelector('.work-dialog');
const dialogClose = dialog.querySelector('.dialog-close');
let opener = null;
document.querySelectorAll('.work-open').forEach(button => button.addEventListener('click', () => {
  opener = button;
  const [title, text, picture] = works[Number(button.dataset.work)];
  dialog.querySelector('#dialog-title').textContent = title;
  dialog.querySelector('.dialog-description').textContent = text.replace(/\.\s*$/,'');
  dialog.querySelector('.dialog-image img').src = window.mariaAsset?.(picture) || picture;
  dialog.querySelector('.dialog-image img').alt = title;
  dialog.querySelector('.dialog-project-link').hidden = button.dataset.work!=='2';
  const scrollBefore = window.scrollY;
  document.body.classList.add('modal-open');
  dialog.showModal();
  dialogClose.focus({preventScroll:true});
  if(window.scrollY!==scrollBefore) window.scrollTo({top:scrollBefore,behavior:'instant'});
}));
function closeDialog() {
  dialog.close();
}
dialogClose.addEventListener('click', closeDialog);
dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
dialog.querySelector('.dialog-contact').addEventListener('click', closeDialog);
dialog.querySelector('.dialog-project-link').addEventListener('click',()=>{opener=null;closeDialog();});
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); opener?.focus({preventScroll:true}); });

// Линия прогресса просмотра страницы
const progressIndicator=document.querySelector('.scroll-indicator');
let ticking = false;
function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? window.scrollY / total * 100 : 0;
  if(progressIndicator)progressIndicator.style.transform='scaleX('+Math.min(1,Math.max(0,progress/100)).toFixed(4)+')';
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateProgress);
    ticking = true;
  }
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

// Рабочая заявка для опубликованного сайта (GitHub Pages).
// После первой попытки FormSubmit отправит на адрес владелицы письмо активации.
// Не выдаём заявку за отправленную, пока сервер не подтвердит успех.
const applicationForm = document.querySelector('#application-form');
const submitButton = applicationForm.querySelector('.submit-application');
const formHint = document.querySelector('#form-hint');
const applicationEmail = 'mariakohan13@gmail.com';
const mailApplication = document.querySelector('#mail-application');
// Estimated response windows use the designer's business timezone (Minsk).
function applicationResponseTime(date = new Date()){
 const hour=Number(new Intl.DateTimeFormat('ru-RU',{
  timeZone:'Europe/Minsk',hour:'2-digit',hourCycle:'h23'
 }).format(date));
 if(hour<9)return 'Ожидайте ответа сегодня до 12:00 (по Минску).';
 if(hour<18)return 'Ожидайте ответа ориентировочно в течение 2–3 часов.';
 return 'Ожидайте ответа завтра до 12:00 (по Минску).';
}
function setApplicationStatus(kind,text,allowMail=false){
 formHint.dataset.state=kind;
 formHint.textContent=text;
 mailApplication.hidden=!allowMail;
}
mailApplication.addEventListener('click',composeApplication);
applicationForm.addEventListener('input',()=>{
 if(formHint.dataset.state!=='sending')setApplicationStatus('','');
});
function collectApplication(){
 const name = document.querySelector('#client-name').value.trim();
 const email = document.querySelector('#client-email').value.trim();
 const space = document.querySelector('#client-space').value;
 const message = document.querySelector('#client-message').value.trim();
 return {name,email,space,message,brief:window.mariaStudioBrief||''};
}
function applicationText(data){return ['Имя: '+data.name,'Почта: '+data.email,'Тип проекта: '+data.space,'Пожелания: '+data.message,data.brief?'Концепция интерьера:\n'+data.brief:''].filter(Boolean).join('\n\n');}
function composeApplication(){
 if(!applicationForm.reportValidity())return;
 const d=collectApplication(),text=applicationText(d);
 // Keep long design briefs available by copy; some mail clients limit URL length.
 const body=text.length>3200?applicationText({...d,brief:''})+'\n\nКонцепцию интерьера отправлю отдельным файлом.':text;
 window.location.href='mailto:'+applicationEmail+'?subject='+encodeURIComponent('Заявка MARIA.K: '+d.space)+'&body='+encodeURIComponent(body);
 setApplicationStatus('info','Открывается почтовое приложение. Проверьте письмо и нажмите «Отправить» в нём.');
}
applicationForm.addEventListener('submit', async event => {
 event.preventDefault();
 if (!applicationForm.reportValidity()) return;
 const d=collectApplication();
 if(!d.name||!d.email||!d.space||!d.message)return;
 if(location.protocol==='file:'){
  setApplicationStatus('demo','Заявка успешно оформлена!\n'+applicationResponseTime(),true);
  return;
 }
 submitButton.disabled=true;submitButton.textContent='Отправляем…';setApplicationStatus('sending','Отправляем заявку…');
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),14000);
 try{
  const response=await fetch(applicationForm.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},signal:controller.signal,body:JSON.stringify({name:d.name,email:d.email,'Помещение':d.space,'Сообщение':d.message,...(d.brief?{'Концепция интерьера':d.brief}:{}),_subject:'Заявка MARIA.K: '+d.space,_template:'table',_honey:applicationForm.querySelector('[name="_honey"]').value})});
  const result=await response.json();
  if(!response.ok||!(result.success===true||result.success==='true'))throw new Error('Не подтверждено');
  const resultMessage=String(result.message||'');
  if(/activat|confirm|verification/i.test(resultMessage)){setApplicationStatus('error','Сервис ожидает активации почты владельца. Заявка ещё не отправлена.',true);return;}
  setApplicationStatus('success','Заявка успешно отправлена! Спасибо за обращение.\n'+applicationResponseTime());
  applicationForm.reset();window.mariaStudioBrief='';document.querySelector('#attached-studio').hidden=true;
 }catch(error){setApplicationStatus('error','Не удалось подтвердить отправку. Проверьте подключение и попробуйте ещё раз.',true);}
 finally{clearTimeout(timeout);submitButton.disabled=false;submitButton.textContent='Отправить заявку';}
});

// Проектные концепции: галерея и интерактивные пояснения.
const technologyProjects = [
  {
    "name": "AutoCAD",
    "type": "Планировка и чертежи",
    "title": "Планировка квартиры",
    "desc": "Подготавливаю планы с размерами, расстановкой мебели и расположением перегородок. На чертежах можно заранее проверить ширину проходов, открывание дверей и размещение оборудования, чтобы избежать переделок во время ремонта.",
    "story": "Работу над интерьером начинаю с планировки. В этой квартире кухня, столовая и гостиная объединены в одном помещении, а спальня расположена отдельно. В AutoCAD я могу нанести размеры, сравнить варианты расстановки мебели и проверить расстояния между предметами. После согласования планировки на её основе готовятся чертежи для строителей.",
    "points": [
      [
        57,
        82,
        "Свободный проход",
        "При планировании прихожей проверяю ширину прохода от входной двери к комнатам. На чертеже удобно обозначить направление открывания дверей и убедиться, что они не будут задевать мебель. Особенно важно сохранить свободное место рядом со шкафами."
      ],
      [
        28,
        57,
        "Обеденная зона",
        "Круглый стол хорошо подходит для этой обеденной зоны: вокруг него можно свободно перемещаться, не задевая острые углы. При подготовке чертежа учитываю не только диаметр стола, но и место, необходимое для отодвинутых стульев."
      ],
      [
        29,
        35,
        "Гостиная",
        "Диван и журнальный столик образуют отдельное место для отдыха в общей комнате. На плане проверяю расстояние между ними и положение мебели относительно основных проходов, чтобы можно было удобно пользоваться гостиной, не мешая тем, кто находится на кухне."
      ],
      [
        73,
        31,
        "Спальня",
        "В спальне важно сохранить подход к кровати и место для прикроватных тумб. При выборе мебели проверяю её реальные габариты и оставляю пространство для открывания шкафа, чтобы комнатой было удобно пользоваться каждый день."
      ],
      [
        37,
        81,
        "Кухня",
        "Кухонную мебель располагаю с учётом мест подключения техники и сантехники. На чертеже можно проверить длину столешницы, положение мойки и варочной панели, а также предусмотреть место для хранения посуды и продуктов."
      ]
    ],
    "image": "case-autocad.webp",
    "icon": "brand-autocad.svg"
  },
  {
    "name": "Archicad",
    "type": "Архитектурная модель",
    "title": "Объёмная модель квартиры",
    "desc": "Создаю архитектурную модель квартиры, в которой можно рассмотреть стены, окна, двери и расположение комнат в объёме. Это помогает согласовать планировку и понять, как будут выглядеть помещения ещё до начала отделочных работ.",
    "story": "В Archicad я работаю с архитектурной моделью квартиры, в которой стены, окна, двери и перекрытия имеют собственные размеры и свойства. В отличие от обычного плана, объёмная модель позволяет рассмотреть помещения с разных сторон. Здесь хорошо видно, как общая зона связана со спальней и санузлом. При изменении модели можно обновить связанные с ней чертежи.",
    "points": [
      [
        43,
        39,
        "Гостиная",
        "Диван отделяет место для отдыха от обеденной зоны без дополнительной перегородки. В объёмной модели можно оценить, насколько такое расположение мебели сохраняет пространство открытым, и проверить удобство перехода между кухней и гостиной."
      ],
      [
        77,
        28,
        "Кухня",
        "Кухонные шкафы и техника размещены вдоль стены, благодаря чему центральная часть комнаты остаётся свободной. В модели можно проверить размеры кухонного блока, его высоту и расположение относительно окон и соседних стен."
      ],
      [
        42,
        69,
        "Спальня",
        "Спальня отделена от общей части квартиры перегородками. В Archicad можно уточнить размеры комнаты, положение дверного проёма и размещение кровати, чтобы заранее согласовать планировку и сохранить необходимое место для хранения."
      ],
      [
        78,
        49,
        "Санузел",
        "При проектировании санузла учитываю размеры помещения, открывание двери и расположение сантехники. Архитектурная модель позволяет проверить эти элементы вместе со стенами и проёмами. Возможность подключения оборудования к коммуникациям уточняется отдельно по инженерным данным."
      ],
      [
        51,
        14,
        "Окна",
        "Большие окна дают возможность разместить обеденную группу и место для отдыха ближе к дневному свету. В модели можно оценить размеры и высоту оконных проёмов, а также проверить, не перекрывает ли их высокая мебель."
      ]
    ],
    "image": "case-archicad.webp",
    "icon": "brand-archicad.svg"
  },
  {
    "name": "SketchUp",
    "type": "Эскизное моделирование",
    "title": "Кухня с островом",
    "desc": "Создаю эскизы интерьера в 3D, чтобы сравнить варианты мебели, её размеры и расположение. Вы можете заранее представить будущую комнату, оценить пропорции предметов и выбрать подходящее решение до подготовки окончательного проекта.",
    "story": "В SketchUp удобно быстро менять размеры и расположение мебели, а затем рассматривать результат с разных сторон. В этой кухне высокие шкафы объединены в один блок, а остров служит дополнительной рабочей поверхностью и местом для завтраков. На этапе эскиза можно сравнить несколько размеров острова, расположение стульев и высоту подвесного светильника, прежде чем переходить к заказу мебели.",
    "points": [
      [
        17,
        43,
        "Встроенные шкафы",
        "Высокие шкафы объединяют встроенную технику и места для хранения. В эскизе можно изменить высоту и ширину отдельных модулей, проверить расположение духовки и оценить, сколько свободного места останется на основной столешнице."
      ],
      [
        58,
        65,
        "Кухонный остров",
        "Остров создаёт дополнительное место для приготовления еды. При моделировании проверяю его длину, глубину и расстояние до основной кухни: важно, чтобы дверцы шкафов и техника свободно открывались, а человек мог пройти между ними."
      ],
      [
        66,
        36,
        "Светильник над островом",
        "Линейный светильник повторяет форму острова. В SketchUp можно примерить разные варианты его длины и высоты подвеса, чтобы он не мешал обзору и хорошо сочетался со столешницей. Достаточность освещения проверяется отдельно."
      ],
      [
        60,
        86,
        "Место для завтраков",
        "Барные стулья позволяют использовать остров для завтраков и небольших перекусов. При подборе модели учитываю высоту сиденья, расстояние до столешницы и свободное место для ног. Также проверяю, можно ли отодвинуть стул, не перекрывая проход."
      ],
      [
        82,
        54,
        "Рабочая поверхность",
        "Рядом с мойкой предусматриваю свободный участок столешницы для подготовки продуктов и посуды. В эскизе удобно проверить длину этой поверхности, положение техники и высоту верхних шкафов, чтобы кухней было комфортно пользоваться."
      ]
    ],
    "image": "case-sketchup.webp",
    "icon": "brand-sketchup.svg"
  },
  {
    "name": "3ds Max",
    "type": "Детальное 3D-моделирование",
    "title": "Ванная комната с округлыми формами",
    "desc": "Моделирую мебель, сантехнику и декоративные элементы в 3D. Детальная проработка форм, скруглений и пропорций помогает представить, как предметы будут сочетаться между собой и выглядеть на итоговой визуализации.",
    "story": "В этой ванной комнате основное внимание уделено округлым формам сантехники и мебели. Отдельностоящая ванна, подвесная тумба и арочные зеркала поддерживают общую композицию. В 3ds Max можно проработать геометрию каждого предмета, сгладить изгибы и проверить мелкие детали с разных ракурсов. Это особенно полезно при разработке мебели по индивидуальным размерам.",
    "points": [
      [
        24,
        74,
        "Отдельностоящая ванна",
        "При моделировании чаши ванны прорабатываю форму бортиков, толщину стенок и плавность изгибов. Полигональная сетка помогает контролировать геометрию, а сглаживание позволяет избежать заметных углов на округлой поверхности при визуализации крупным планом."
      ],
      [
        77,
        65,
        "Подвесная тумба",
        "Скруглённые торцы подвесной тумбы повторяют форму ванны. В модели можно проверить её глубину, толщину столешницы и расположение раковин. Свободное пространство под мебелью облегчает уборку и делает массивную тумбу визуально легче."
      ],
      [
        86,
        27,
        "Арочные зеркала",
        "Вытянутые арочные зеркала подчёркивают высоту стены. При моделировании можно подобрать радиус закругления, ширину рамки и расстояние между зеркалами, а также предусмотреть место для контурной подсветки."
      ],
      [
        40,
        40,
        "Душевая перегородка",
        "Прозрачная перегородка отделяет душевую и при этом не закрывает остальную часть ванной. В 3D-модели можно проработать толщину стекла, края и крепления, чтобы детали выглядели убедительно даже при близком рассмотрении."
      ],
      [
        42,
        86,
        "Декоративный столик",
        "Небольшой столик возле ванны удобно использовать для полотенца и средств ухода. Его цилиндрическая форма сочетается с округлой сантехникой. В модели можно подобрать высоту и диаметр столика, чтобы он не занимал лишнего места рядом с ванной."
      ]
    ],
    "image": "case-max-bath.webp",
    "icon": "brand-max.svg"
  },
  {
    "name": "Corona Renderer",
    "type": "Фотореалистичная визуализация",
    "title": "Гостиная с тёплым освещением",
    "desc": "Создаю реалистичные изображения будущего интерьера, чтобы вы могли оценить цвет отделки, фактуры мебели и освещение до ремонта. Визуализация помогает сравнить разные материалы и варианты света перед покупкой.",
    "story": "В этой гостиной сочетаются тёплое дерево, светлая обивка и натуральный камень. Днём интерьер освещается через большое окно, а вечером основную роль играют подвесные светильники и подсветка полок. В Corona Renderer можно отдельно регулировать яркость и цвет света, сравнивать освещение и оценивать, как меняется внешний вид материалов. Это позволяет согласовать атмосферу комнаты до начала ремонта.",
    "points": [
      [
        13,
        38,
        "Дневной свет",
        "Лёгкие шторы смягчают прямой свет из большого окна. На визуализации можно оценить, как он распределяется по комнате, какие участки остаются в тени и насколько хорошо при дневном освещении читаются оттенки мебели и стен."
      ],
      [
        72,
        32,
        "Подсветка полок",
        "Подсветка внутри стеллажа выделяет деревянные поверхности и предметы на полках. Для тёплого вечернего света можно рассмотреть цветовую температуру 2700-3000 К. В Corona LightMix удобно сравнить различные настройки яркости и оттенка этой группы светильников."
      ],
      [
        52,
        15,
        "Подвесные светильники",
        "Кольцевые подвесы дополняют общее освещение над диванной группой. В визуализации можно отдельно настроить их яркость и посмотреть, как меняется внешний вид гостиной при включении разных групп света. Это помогает подобрать комфортное вечернее освещение."
      ],
      [
        44,
        74,
        "Каменная столешница",
        "Боковой свет подчёркивает небольшие неровности и поры на поверхности каменного столика. При настройке материала можно изменить шероховатость и выраженность рельефа, чтобы сравнить более гладкую и матовую отделку ещё до выбора конкретного камня."
      ],
      [
        76,
        68,
        "Текстиль",
        "Светлая обивка дивана сочетается с более тёмными подушками и пледом. Реалистичная визуализация позволяет рассмотреть плетение ткани, складки и мягкие тени. Так проще понять, как выбранные оттенки будут сочетаться с деревом и камнем при разном освещении."
      ]
    ],
    "image": "case-corona.webp",
    "icon": "brand-corona.svg"
  },
  {
    "name": "DIALux evo",
    "type": "Проектирование освещения",
    "title": "Освещение спальни и зоны отдыха",
    "desc": "Подбираю расположение светильников с учётом назначения каждой части помещения. В DIALux evo можно проверить распределение света, сравнить варианты оборудования и рассчитать освещённость для чтения, отдыха и других занятий.",
    "story": "Для спальни и зоны отдыха подбираю несколько групп светильников, чтобы можно было читать, отдыхать и свободно перемещаться по комнате, не включая весь свет сразу. В DIALux evo проверяется распределение света с учётом размеров помещения и характеристик светильников. На цветовой схеме синие участки обозначают меньшую освещённость, зелёные - среднюю, жёлтые и оранжевые - более высокую. В пояснениях указаны целевые значения освещённости для подбора оборудования. Нажмите на цифру, чтобы узнать подробнее.",
    "points": [
      [
        34,
        22,
        "Свет для чтения · 220 лк",
        "У кровати предусматриваю отдельные светильники, которые направляют свет на книгу, а не на всю комнату. Это позволяет читать вечером, не включая потолочное освещение и не мешая другому человеку. Светильник лучше выбирать с регулируемым направлением света, чтобы его можно было настроить под удобное положение при чтении."
      ],
      [
        35,
        66,
        "Зона отдыха · 150 лк",
        "В зоне с диваном предпочтительно мягкое освещение, при котором удобно отдыхать, разговаривать или смотреть телевизор. Общее освещение можно дополнить торшером с рассеянным светом. Раздельное включение светильников позволит менять яркость в зависимости от того, чем вы занимаетесь."
      ],
      [
        72,
        47,
        "Освещение прохода · 120 лк",
        "Потолочные светильники располагаю вдоль прохода, чтобы свет охватывал пространство между мебелью и дверями. При подборе оборудования учитываю расстояние между светильниками и ширину их светового пучка. Это помогает избежать резких перепадов освещённости и тёмных участков на полу."
      ],
      [
        80,
        66,
        "Освещение у зеркала · 300 лк",
        "Мягкий равномерный свет у зеркала помогает избежать резких теней на лице. Для нанесения макияжа, бритья и ухода за собой лучше предусмотреть светильники по обеим сторонам зеркала или широкую фронтальную подсветку. Также учитываю цветопередачу источников света, чтобы оттенки кожи и косметики выглядели естественно."
      ],
      [
        55,
        85,
        "Входная зона · 100 лк",
        "У входа предусматриваю освещение пространства возле двери, чтобы было удобно найти выключатель, пройти в комнату и не задеть мебель. Светильник размещаю так, чтобы дверное полотно не перекрывало свет. Отдельное включение этой группы позволяет пользоваться входной зоной, не освещая всю спальню."
      ]
    ],
    "image": "case-dialux.webp",
    "icon": "brand-dialux.webp"
  }
];
const techDialog = document.querySelector('.tech-dialog');
const caseImage = document.querySelector('#case-image');
const caseHotspots = document.querySelector('#case-hotspots');
const caseNotes = document.querySelector('#case-notes');
const caseCopy = techDialog.querySelector('.case-copy');
const casePrev = techDialog.querySelector('.case-prev');
const caseNext = techDialog.querySelector('.case-next');
let activeCase = 0;
let caseOpener = null;
let activeCasePoint = 0;
let compactCaseUI = null;
function ensureCompactCase(){
  if(compactCaseUI)return compactCaseUI;
  const make=(tag,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;return el;};
  const strip=make('div','case-number-strip');
  strip.setAttribute('role','group');strip.setAttribute('aria-label','Номера деталей изображения');
  const detail=make('div','case-active-detail');
  detail.setAttribute('aria-live','polite');
  const line=make('div','case-selected-heading'),num=make('span','case-selected-number'),heading=make('h3');
  const message=make('p');line.append(num,heading);detail.append(line,message);
  const info=make('details','case-project-info'),summary=make('summary'),desc=make('p'),story=make('p');
  summary.textContent='О программе и проекте';info.append(summary,desc,story);
  techDialog.querySelector('.case-visual').append(strip);
  caseCopy.append(detail,info);
  compactCaseUI={strip,detail,num,heading,message,info,desc,story,caseIndex:-1};
  return compactCaseUI;
}
function syncCompactCase(render=false){
  if(!compactLayout.matches){
    if(compactCaseUI){
      const {strip,detail,info}=compactCaseUI;strip.remove();detail.remove();info.remove();compactCaseUI=null;
    }
    return;
  }
  if(!render&&!techDialog.open)return;
  const data=technologyProjects[activeCase];
  if(!data||!data.points[activeCasePoint])return;
  const ui=ensureCompactCase();
  if(ui.caseIndex!==activeCase){
    ui.strip.replaceChildren();
    data.points.forEach((point,i)=>{
      const b=document.createElement('button');
      b.type='button';b.dataset.point=i;b.textContent=String(i+1);
      b.setAttribute('aria-label','Деталь '+(i+1)+': '+point[2]);
      b.addEventListener('click',()=>selectPoint(i,true));ui.strip.append(b);
    });
    ui.desc.textContent=data.desc;ui.story.textContent=data.story;
    ui.info.open=false;ui.caseIndex=activeCase;
  }
  const point=data.points[activeCasePoint];
  ui.num.textContent=String(activeCasePoint+1);
  ui.heading.textContent=point[2];ui.message.textContent=point[3];
  [...ui.strip.children].forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.point)===activeCasePoint)));
}
compactLayout.addEventListener?.('change',()=>syncCompactCase());
function selectPoint(index, reveal = false) {
  if(!technologyProjects[activeCase]?.points[index])return;
  activeCasePoint=index;
  [...caseHotspots.children, ...caseNotes.children].forEach(el => el.setAttribute('aria-pressed', String(Number(el.dataset.point) === index)));
  if(compactLayout.matches){
    syncCompactCase(true);
    if(reveal)caseCopy.scrollTop=0;
    return;
  }
  const row = caseNotes.children[index];
  if (reveal && row && techDialog.open) {
    // На широком экране сохраняется исходная прокрутка только правой колонки.
    const top = row.getBoundingClientRect().top - caseCopy.getBoundingClientRect().top + caseCopy.scrollTop - 8;
    caseCopy.scrollTo({ top, behavior: 'instant' });
  }
}
function showCase(index, selectedPoint = 0) {
  activeCase = index;
  const data = technologyProjects[index];
  document.querySelector('#case-program').textContent = data.name;
  const icon = document.querySelector('#case-icon');
  icon.hidden = false;
  icon.classList.toggle('dialux-logo', index === 5);
  icon.src = window.mariaAsset?.(data.icon) || data.icon;
  document.querySelector('#case-type').textContent = data.type;
  document.querySelector('#tech-dialog-title').textContent = data.title;
  document.querySelector('#case-story').textContent = data.story;
  caseImage.src = window.mariaAsset?.(data.image) || data.image;
  caseImage.alt = data.title;
  caseHotspots.replaceChildren();
  caseNotes.replaceChildren();
  data.points.forEach(([x,y,title,note],i) => {
    const point = document.createElement('button');
    point.type = 'button'; point.className = 'case-point'; point.dataset.point = i;
    point.style.left = x + '%'; point.style.top = y + '%'; point.innerHTML = `<span class="case-point-dot">${i+1}</span>`;
    point.setAttribute('aria-label', title);
    point.addEventListener('click', () => selectPoint(i, true));
    caseHotspots.append(point);
    const row = document.createElement('button'); row.type = 'button'; row.className = 'case-note'; row.dataset.point = i;
    const num = document.createElement('span'); num.textContent = i+1;
    const body = document.createElement('div'); const heading = document.createElement('strong'); heading.textContent = title;
    const text = document.createElement('small'); text.textContent = note;
    body.append(heading,text); row.append(num,body); row.addEventListener('click', () => selectPoint(i)); caseNotes.append(row);
  });
  selectPoint(selectedPoint); casePrev.disabled = index === 0; caseNext.disabled = index === technologyProjects.length-1;
  caseCopy.scrollTop = 0;
  techDialog.scrollTop = 0;
}
document.querySelectorAll('.tech-open').forEach(button => button.addEventListener('click', () => {
  caseOpener = button;
  const selectedPoint = Number(button.dataset.point || 0);
  showCase(Number(button.dataset.tech), selectedPoint);
  const scrollBefore = window.scrollY;
  document.body.classList.add('modal-open');
  techDialog.showModal();
  techDialog.querySelector('.case-close').focus({preventScroll:true});
  if(window.scrollY!==scrollBefore) window.scrollTo({top:scrollBefore,behavior:'instant'});
  if (button.hasAttribute('data-point')) selectPoint(selectedPoint, true);
}));
casePrev.addEventListener('click', () => { if(activeCase>0) showCase(activeCase-1); });
caseNext.addEventListener('click', () => { if(activeCase<technologyProjects.length-1) showCase(activeCase+1); });
techDialog.querySelector('.case-close').addEventListener('click', () => techDialog.close());
techDialog.addEventListener('click', event => { if(event.target===techDialog) techDialog.close(); });
techDialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); caseOpener?.focus({preventScroll:true}); });

// Интерактивная архитектурная композиция на главной.
(() => {
  const hero = document.querySelector('#cinematic-hero');
  const scene = document.querySelector('.cinematic-scene');
  const photo = document.querySelector('.scene-photography');
  const header = document.querySelector('.luxe-header');
  if (!hero || !scene || !photo || !header) return;
  const glowDot = hero.querySelector('.orbit-glint');
  const house = hero.querySelector('.scene-house');
  const focus = hero.querySelector('.scene-focus');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = compactLayout;
  const callouts = [...hero.querySelectorAll('.hero-callout')].map(el=>({
    el, link:el.querySelector('button'), line:el.querySelector('.callout-line'),
    x:Number(el.dataset.x)/100, y:Number(el.dataset.y)/100, edge:el.dataset.edge
  }));
  let viewportVisible = true, photoReady = false, measureFrame = 0;
  let motion = [];
  const housePeriod = 2*Math.PI/.95*1000, orbitPeriod = 2*Math.PI/.66*1000;
  let selectedAchievements = 'all';
  const about = document.querySelector('#about');
  const achievements = document.querySelector('#achievements');
  const technologies = document.querySelector('#technologies');
  const studioSection=document.querySelector('#interior-studio');
  const contacts = document.querySelector('#contacts');

  // Не начинаем левитацию, пока не загружены оба слоя фотографии.
  Promise.all(['hero-scene.webp','hero-plate.webp','hero-house-v3.webp'].map(src=>new Promise((resolve,reject)=>{
    const img=new Image(); img.onload=resolve;img.onerror=reject;img.src=window.mariaAsset?.(src)||src;
  }))).then(()=>{
    photoReady=true;hero.classList.add('scene-ready');measure();
  }).catch(()=>{ /* исходное цельное фото всегда остаётся видимым */ });

  // Only geometry changes require JS. Continuous motion uses composited transform/opacity
  // keyframes, not inherited custom properties or changing left/top on every frame.
  function syncMotion(){
    const playing=viewportVisible&&!document.hidden&&!reduce.matches;
    hero.classList.toggle('motion-paused',!playing);
    motion.forEach(a=>{
      if(playing){if(a.playState!=='running')a.play();}
      else if(a.playState!=='paused')a.pause();
    });
  }
  function measure(){
    const width=photo.clientWidth,height=photo.clientHeight;
    if(!width||!height)return;
    const saved=new Map(motion.map(a=>[a.id,a.currentTime||0]));
    motion.forEach(a=>a.cancel());motion=[];
    const animated=photoReady&&!reduce.matches&&typeof house?.animate==='function';
    const amplitude=Math.min(12,height*.015);
    // A full cycle begins and ends at the same point, with no discontinuity.
    const floatAt=a=>-amplitude/2+Math.cos(a)*amplitude/2;
    const frames=(fn,n=96)=>Array.from({length:n+1},(_,i)=>({offset:i/n,...fn(2*Math.PI*i/n)}));
    function animate(el,id,keyframes,duration){
      if(!el||!animated)return;
      const a=el.animate(keyframes,{duration,iterations:Infinity,easing:'linear'});
      a.id=id;a.currentTime=saved.get(id)||saved.get(id.startsWith('hero-line')||id==='hero-focus'?'hero-house':id)||0;
      motion.push(a);
    }
    // Batch all layout reads before updating geometry.
    const geometry=callouts.map(c=>{
      const bx=c.el.offsetLeft,by=c.el.offsetTop,w=c.link.offsetWidth,h=c.link.offsetHeight;
      const tx=c.x*width,ty=c.y*height;
      let sx=0,sy=h/2;
      if(c.edge==='right'){sx=w;sy=h*.72;}
      else if(c.edge==='left'){sx=0;sy=h*.48;}
      else {sx=Math.max(w*.24,Math.min(w*.76,tx-bx));sy=h;}
      const dx=tx-bx-sx,dy=ty-by-sy,baseLength=Math.max(1,Math.hypot(dx,dy));
      return {...c,sx,sy,dx,dy,baseLength};
    });
    animate(house,'hero-house',frames(a=>({transform:'translate3d(0,'+floatAt(a)+'px,0)'})),housePeriod);
    animate(focus,'hero-focus',frames(a=>({transform:'translate(-50%,-50%) translate3d(0,'+floatAt(a)+'px,0)'})),housePeriod);
    if(!compact.matches)geometry.forEach((c,i)=>{
      const baseAngle=Math.atan2(c.dy,c.dx);
      const transform=f=>{
        const raw=Math.atan2(c.dy+f,c.dx)-baseAngle;
        const angle=baseAngle+Math.atan2(Math.sin(raw),Math.cos(raw));
        return 'rotate('+angle+'rad) scaleX('+(Math.hypot(c.dx,c.dy+f)/c.baseLength)+')';
      };
      c.line.style.left=c.sx+'px';c.line.style.top=c.sy+'px';c.line.style.width=c.baseLength+'px';
      c.line.style.transform=transform(0);
      animate(c.line,'hero-line-'+i,frames(a=>({transform:transform(floatAt(a))})),housePeriod);
    });
    if(glowDot){
      // Fixed layout position at the center of the orbit; no left/top writes per frame.
      animate(glowDot,'hero-orbit',frames(a=>({
        transform:'translate3d('+(width*.20*Math.cos(a))+'px,'+(height*(.0515*Math.sin(a)-.014*Math.cos(a)))+'px,0) translate(-50%,-50%)',
        opacity:.52+.40*(Math.sin(a)+1)/2
      }),120),orbitPeriod);
    }
    syncMotion();
  }
  function queueMeasure(){
    if(!measureFrame)measureFrame=requestAnimationFrame(()=>{measureFrame=0;measure();});
  }
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(queueMeasure);observer.observe(scene);observer.observe(photo);
    callouts.forEach(c=>observer.observe(c.link));
  }
  window.addEventListener('resize',queueMeasure,{passive:true});
  if(document.fonts?.ready)document.fonts.ready.then(queueMeasure);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      viewportVisible=entry.isIntersecting;syncMotion();
    },{threshold:0.01}).observe(photo);
  }
  document.addEventListener('visibilitychange',syncMotion);
  reduce.addEventListener?.('change',queueMeasure);
  compact.addEventListener?.('change',queueMeasure);
  callouts.forEach(c=>{
    c.link.addEventListener('pointerenter',()=>hero.classList.add('house-active'));
    c.link.addEventListener('pointerleave',()=>hero.classList.remove('house-active'));
    c.link.addEventListener('focus',()=>hero.classList.add('house-active'));
    c.link.addEventListener('blur',()=>hero.classList.remove('house-active'));
  });

  // Витрина услуг: каждый указатель раскрывает реальные этапы работы дизайнера.
  const details={
    plan:{title:'Планировочные решения',image:'service-plan.webp',text:'Сопоставляю исходную геометрию помещения, функциональные зоны и сценарии жизни. Предлагаю варианты организации пространства с учётом удобства перемещения, приватности и хранения.',deliverables:['Анализ исходной планировки и потребностей','Варианты функционального зонирования','Согласованная расстановка мебели']},
    materials:{title:'Подбор материалов',image:'service-materials.webp',text:'Формирую цветовую и материальную концепцию, учитывая характер освещения, сочетание фактур и особенности эксплуатации разных зон.',deliverables:['Единая цветовая палитра','Предложения по отделке стен и пола','Сочетания текстиля, дерева и камня']},
    furniture:{title:'Подбор мебели',image:'service-furniture.webp',text:'Разрабатываю мебельную композицию с учётом масштаба помещения, эргономики и визуальных связей. Подбираю предметы, которые поддерживают концепцию, а не существуют отдельно от неё.',deliverables:['Рекомендации по типам и габаритам мебели','Сочетания обивки, отделки и форм','Варианты организации функциональных зон']},
    light:{title:'Светодизайн',image:'service-light.webp',text:'Прорабатываю многослойное освещение: общее, функциональное и акцентное. Учитываю естественный свет, температуру источников и сценарии использования комнаты.',deliverables:['Концепция расположения источников','Рекомендации по световым акцентам','Дневные и вечерние сценарии']},
    decor:{title:'3D-визуализация',image:'service-render.webp',text:'Перевожу согласованную концепцию в объёмную модель, чтобы оценить пропорции, композицию, материалы и свет до реализации.',deliverables:['Объёмная модель пространства','Визуализации ключевых ракурсов','Уточнение фактур и деталей']}
  };
  const note=hero.querySelector('#house-note'),noteTitle=hero.querySelector('#house-note-title'),noteText=hero.querySelector('#house-note-description'),noteClose=hero.querySelector('.house-note-close'),notePhoto=hero.querySelector('#house-note-photo'),deliverables=hero.querySelector('#house-note-deliverables'),lightControls=hero.querySelector('#service-demo');
  const preloadedServices=Object.values(details).map(detail=>{const img=new Image();img.src=window.mariaAsset?.(detail.image)||detail.image;img.decode?.().catch(()=>{});return img;});
  let activeDetail=null;
  const intro=hero.querySelector('.luxe-intro');
  const metrics=hero.querySelector('.hero-credentials');
  const metricsNext=metrics.nextSibling;
  const noteNext=note.nextSibling;
  const hotspots=hero.querySelector('.hero-hotspots');
  const servicesHeading=document.createElement('h2');
  servicesHeading.className='hero-services-heading';
  servicesHeading.textContent='Услуги дизайнера';
  let serviceDialog=null;
  // Исходное расположение всех элементов на компьютере сохранено.
  function syncCompactLayout(){
    if(activeDetail)closeDetail(false);
    if(compactLayout.matches){
      hero.append(metrics);
      if(!servicesHeading.isConnected)hotspots.prepend(servicesHeading);
      callouts.forEach(c=>c.link.setAttribute('aria-haspopup','dialog'));
    }else{
      intro.insertBefore(metrics,metricsNext);
      servicesHeading.remove();
      callouts.forEach(c=>c.link.removeAttribute('aria-haspopup'));
    }
    queueMeasure();
  }
  function restoreServiceScroll(position){
    if(Math.abs(window.scrollY-position)>1)window.scrollTo({top:position,behavior:'instant'});
  }
  function createServiceDialog(){
    if(serviceDialog)return serviceDialog;
    const dialog=document.createElement('dialog');
    dialog.id='mobile-service-dialog';
    dialog.setAttribute('aria-labelledby','house-note-title');
    dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetail(true);});
    dialog.addEventListener('close',()=>{if(serviceDialog===dialog&&activeDetail&&!dialog.open)closeDetail(true);});
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail(true);
    });
    document.body.append(dialog);
    serviceDialog=dialog;
    return dialog;
  }
  function closeDetail(restoreFocus=false){
    const position=window.scrollY,old=activeDetail;activeDetail=null;
    if(serviceDialog){
      const dialog=serviceDialog;serviceDialog=null;
      if(dialog.open)dialog.close();
      intro.insertBefore(note,noteNext);
      dialog.remove();document.body.classList.remove('service-modal-open');
    }
    note.hidden=true;hero.classList.remove('detail-open');delete hero.dataset.detail;
    hero.dataset.light='warm';
    lightControls.querySelectorAll('[data-light-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lightMode==='warm')));
    callouts.forEach(c=>{c.el.classList.remove('selected');c.link.setAttribute('aria-expanded','false');});
    if(restoreFocus)old?.link.focus({preventScroll:true});
    restoreServiceScroll(position);
  }
  function openDetail(callout){
    if(activeDetail===callout){closeDetail(true);return;}
    const key=callout.link.dataset.detail,detail=details[key];if(!detail)return;
    const position=window.scrollY;
    activeDetail=callout;callouts.forEach(c=>{const active=c===callout;c.el.classList.toggle('selected',active);c.link.setAttribute('aria-expanded',String(active));});
    noteTitle.textContent=detail.title;noteText.textContent=detail.text.replace(/\.\s*$/,'');notePhoto.src=window.mariaAsset?.(detail.image)||detail.image;notePhoto.alt=detail.title+' - концептуальная иллюстрация';
    document.dispatchEvent(new CustomEvent('maria-service',{detail:{key,title:detail.title}}));
    deliverables.replaceChildren(...detail.deliverables.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));
    lightControls.hidden=key!=='light';if(key!=='light')hero.dataset.light='warm';
    hero.dataset.detail=key;hero.style.setProperty('--detail-x',(callout.x*100)+'%');hero.style.setProperty('--detail-y',(callout.y*100)+'%');
    note.hidden=false;hero.classList.add('detail-open');syncMotion();
    if(compactLayout.matches){
      const dialog=createServiceDialog();
      dialog.append(note);
      document.body.classList.add('service-modal-open');
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
      noteClose.focus({preventScroll:true});
    }
    restoreServiceScroll(position);
  }
  callouts.forEach(c=>c.link.addEventListener('click',()=>openDetail(c)));
  noteClose.addEventListener('click',()=>closeDetail(true));
  hero.addEventListener('keydown',e=>{if(e.key==='Escape'&&!note.hidden){e.preventDefault();closeDetail(true);}});
  compactLayout.addEventListener?.('change',syncCompactLayout);
  syncCompactLayout();
  lightControls.querySelectorAll('[data-light-mode]').forEach(button=>button.addEventListener('click',()=>{hero.dataset.light=button.dataset.lightMode;lightControls.querySelectorAll('[data-light-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));}));
  // «Проекты» использует существующий фильтр портфолио, а «Достижения» показывает все карточки.
  document.querySelectorAll('[data-project-filter]').forEach(link=>link.addEventListener('click',()=>{
    selectedAchievements=link.dataset.projectFilter;
    document.querySelector('.filter[data-filter="'+selectedAchievements+'"]')?.click();
  }));
  document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
    selectedAchievements=button.dataset.filter;
    updateHeader();
  }));
  const navLinks=[...header.querySelectorAll('.nav-link')];
  let headerFrame=0,lastNavSection='',lastScrolled;
  function updateHeader(){
    headerFrame=0;
    const scrolled=scrollY>20;
    const limit=header.offsetHeight+Math.min(innerHeight*.25,180);
    let id='#home';
    if(contacts.getBoundingClientRect().top<=limit)id='#contacts';
    else if(studioSection && studioSection.getBoundingClientRect().top<=limit)id='#interior-studio';
    else if(technologies.getBoundingClientRect().top<=limit)id='#technologies';
    else if(about.getBoundingClientRect().top<=limit)id='#about';
    else if(achievements.getBoundingClientRect().top<=limit)id='#achievements';
    if(scrolled!==lastScrolled){header.classList.toggle('is-scrolled',scrolled);lastScrolled=scrolled;}
    if(id===lastNavSection)return;
    lastNavSection=id;
    navLinks.forEach(link=>{
      const active=link.getAttribute('href')===id&&(id!=='#achievements'||link.dataset.projectFilter==='all');
      link.classList.toggle('active',active);
      if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
    });
  }
  function queueHeader(){if(!headerFrame)headerFrame=requestAnimationFrame(updateHeader);}
  window.addEventListener('scroll',queueHeader,{passive:true});
  window.addEventListener('resize',queueHeader,{passive:true});
  measure();updateHeader();
})();

// Контактная карточка: копирование с честным уведомлением о результате.
(() => {
  const button=document.querySelector('#copy-email'),status=document.querySelector('#social-status');
  if(!button||!status)return;
  const mail='mariakohan13@gmail.com';
  button.addEventListener('click',async()=>{
    let copied=false;
    try { if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(mail);copied=true;} } catch(e){}
    if(!copied){
      const input=document.createElement('textarea');input.value=mail;input.style.cssText='position:fixed;left:-9999px;top:0;';document.body.append(input);input.select();
      try{copied=document.execCommand('copy');}catch(e){} input.remove();
    }
    status.textContent=copied?'Адрес скопирован!':'Не удалось скопировать. Адрес: '+mail;
    button.classList.toggle('copied',copied);
    if(copied)setTimeout(()=>button.classList.remove('copied'),1300);
  });
})();


// Компактное расположение дополнительных элементов. При выходе из мобильного
// режима DOM возвращается в исходный порядок, включая разметку десктопа.
(() => {
  const metrics=document.querySelector('#cinematic-hero .hero-credentials');
  const toggle=document.createElement('button');
  toggle.type='button';toggle.className='metrics-toggle';
  const overview=document.querySelector('#about');
  const tabs=overview.querySelector('.example-tabs');
  const exhibit=overview.querySelector('.transformation-exhibit');
  const originalParent=tabs.parentNode, originalNext=tabs.nextSibling;
  const phoneProject=matchMedia('(max-width:700px) and (orientation:portrait)');
  let expanded=false;
  const parts=[...metrics.querySelectorAll('.metrics-extra,.client-trend,.education-mini')];
  const ids=['compact-metrics-extra','compact-metrics-clients','compact-metrics-education'];
  function updateMetrics(){
    metrics.classList.toggle('compact-metrics-collapsed',!expanded);
    toggle.setAttribute('aria-expanded',String(expanded));
    toggle.textContent=expanded?'Скрыть подробности':'Опыт и образование · подробнее';
  }
  toggle.addEventListener('click',()=>{expanded=!expanded;updateMetrics();});
  function sync(){
    if(compactLayout.matches){
      if(!toggle.isConnected){
        parts.forEach((el,i)=>el.id=ids[i]);toggle.setAttribute('aria-controls',ids.join(' '));
        metrics.append(toggle);
      }
      updateMetrics();
    }else{
      toggle.remove();
      metrics.classList.remove('compact-metrics-collapsed');
      parts.forEach(el=>el.removeAttribute('id'));
    }
    if(compactLayout.matches&&phoneProject.matches){
      exhibit.prepend(tabs);
      exhibit.classList.add('compact-project-exhibit');
    }else{
      originalParent.insertBefore(tabs,originalNext);
      exhibit.classList.remove('compact-project-exhibit');
    }
  }
  compactLayout.addEventListener?.('change',sync);
  phoneProject.addEventListener?.('change',sync);
  sync();
})();

// Появление секций без измерений и изменения стилей на каждом шаге прокрутки.
// IntersectionObserver запускает один короткий эффект; CSS/браузер интерполирует
// только прозрачность и translate. Контент не скрывается в ожидании анимации.
(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const targets=[...document.querySelectorAll([
    '#achievements .achievements-top','#achievements .filters','#achievements .work-card',
    '#about .transformation-heading','#about .transformation-copy',
    '#technologies .technologies-heading','#technologies .technology-card',
    '#interior-studio .studio-heading','#application .application-copy',
    '#contacts .social-heading','#contacts .social-card'
  ].join(','))];
  let observer;
  const observed=new WeakSet();
  function stop(){
    observer?.disconnect();
    targets.forEach(el=>el.classList.remove('motion-enter'));
  }
  function connect(){
    stop();
    if(compactLayout.matches||reduced.matches||!('IntersectionObserver' in window))return;
    const initialBottom=innerHeight;
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        const el=entry.target;
        observer.unobserve(el);
        if(observed.has(el))continue;
        observed.add(el);
        if(el.closest('[hidden]')||el.contains(document.activeElement))continue;
        // Content is already visible: no waiting or flashing, even after a jump.
        el.classList.add('motion-enter');
      }
    },{rootMargin:'0px 0px 36px 0px',threshold:0});
    for(const el of targets){
      if(observed.has(el))continue;
      const rect=el.getBoundingClientRect();
      if(!el.closest('[hidden]')&&rect.top<initialBottom&&rect.bottom>0)observed.add(el);
      else observer.observe(el);
    }
  }
  targets.forEach(el=>el.addEventListener('animationend',e=>{
    if(e.target===el&&e.animationName==='portfolio-soft-enter')el.classList.remove('motion-enter');
  }));
  document.addEventListener('focusin',e=>{
    for(const el of targets){
      if(el.contains(e.target)){el.classList.remove('motion-enter');observed.add(el);observer?.unobserve(el);}
    }
  });
  compactLayout.addEventListener?.('change',connect);
  reduced.addEventListener?.('change',connect);
  connect();

  // Local content switches use a lightweight fade, without altering the grid.
  const transitions=new WeakMap();
  function fade(el){
    if(!el||reduced.matches||typeof el.animate!=='function')return;
    transitions.get(el)?.cancel();
    transitions.set(el,el.animate([{opacity:.82},{opacity:1}],
      {duration:260,easing:'cubic-bezier(.16,1,.3,1)'}));
  }
  document.addEventListener('click',event=>{
    if(reduced.matches)return;
    const button=event.target.closest('button');
    if(button?.matches('[data-example]')){
      fade(document.querySelector('#interior-compare'));
      fade(document.querySelector('#example-title'));
      fade(document.querySelector('#example-copy'));
    }else if(button?.matches('[data-focus]'))fade(document.querySelector('#example-insight'));
  });

  // The marquee is not rendered every frame when it is below/above the screen.
  const ticker=document.querySelector('.ticker');
  if(ticker&&'IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>ticker.classList.toggle('ticker-offscreen',!entry.isIntersecting),{threshold:0}).observe(ticker);
  }
})();

// Короткие законченные описания для мобильных карточек. Полные тексты
// остаются в данных проекта / в исходной компьютерной карточке.
(() => {
  const summaries=[
    'Точные планы и расстановка мебели.',
    'Объёмная модель квартиры и её планировка.',
    'Эскизы интерьера и варианты мебели.',
    '3D-модели мебели и деталей интерьера.',
    'Реалистичный интерьер, фактуры и свет.',
    'Сценарии освещения и расчёт света.'
  ];
  const cards=[...document.querySelectorAll('#technologies .technology-card')];
  const items=cards.map((card,index)=>{
    const p=document.createElement('p');
    p.className='technology-compact-desc';p.textContent=summaries[index]||'';
    return {p,content:card.querySelector('.technology-content'),button:card.querySelector('.technology-more')};
  });
  const hero=document.querySelector('#cinematic-hero');
  const cta=hero.querySelector('.luxe-bottom'),parent=cta.parentNode,next=cta.nextSibling;
  const phone=matchMedia('(max-width:700px), (max-width:950px) and (max-height:500px) and (hover:none) and (pointer:coarse)');
  function sync(){
    for(const {p,content,button} of items){
      if(compactLayout.matches){if(!p.isConnected)content.insertBefore(p,button);}
      else p.remove();
    }
    if(compactLayout.matches&&phone.matches){
      hero.append(cta);hero.classList.add('mobile-cta-last');
    }else{
      parent.insertBefore(cta,next);hero.classList.remove('mobile-cta-last');
    }
  }
  compactLayout.addEventListener?.('change',sync);
  phone.addEventListener?.('change',sync);
  sync();
})();
