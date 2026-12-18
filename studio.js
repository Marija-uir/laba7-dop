/* MARIA.K · Интерактивная архитектурная студия.
   Собственная изометрическая модель: все комнаты, мебель, свет и материалы
   рисуются из геометрии в Canvas. Внешние 3D-библиотеки не нужны. */
(() => {
'use strict';
const PI=Math.PI, RW=6, RD=5;
const clone=value=>JSON.parse(JSON.stringify(value));
const textureImages={};let textureRepaint=()=>{};
if(typeof window!=='undefined'&&window.MARIA_TEXTURES)for(const [name,src] of Object.entries(window.MARIA_TEXTURES)){const img=new Image();img.onload=()=>textureRepaint();img.src=src;textureImages[name]=img;}
const WALLS=[
  {id:'ivory',name:'Слоновая кость',color:'#ebe0cd'},
  {id:'sand',name:'Песочный',color:'#cbb69d'},
  {id:'sage',name:'Шалфей',color:'#9fae98'},
  {id:'clay',name:'Глина',color:'#bc8f7c'},
  {id:'mist',name:'Серо-бежевый',color:'#b6b1ab'},
  {id:'white',name:'Молочный',color:'#f4efe5'},
  {id:'mocha',name:'Мокко',color:'#907464'},
  {id:'terracotta',name:'Терракота',color:'#b77358'},
  {id:'smoke',name:'Дымчато-синий',color:'#7d96a2'},
  {id:'forest',name:'Лесной зелёный',color:'#607565'},
  {id:'blush',name:'Пудра',color:'#d8adab'},
  {id:'graphite',name:'Графит',color:'#686563'}
];
const FABRICS=[
  {id:'cream',name:'Крем',color:'#e6d6bf'},
  {id:'taupe',name:'Тауп',color:'#b49c87'},
  {id:'olive',name:'Олива',color:'#899079'},
  {id:'rose',name:'Пыльная роза',color:'#bb8f89'},
  {id:'cocoa',name:'Какао',color:'#806355'},
  {id:'white',name:'Белый',color:'#f5f0e7'},
  {id:'blue',name:'Серо-голубой',color:'#7896ae'},
  {id:'amber',name:'Охра',color:'#cb9d59'},
  {id:'graphite',name:'Графит',color:'#4d5156'},
  {id:'wine',name:'Винный',color:'#8f515c'},
  {id:'forest',name:'Хвойный',color:'#4d6856'},
  {id:'lilac',name:'Лиловый',color:'#a69ab7'}
];
const FLOORS=[
 {id:'oak',name:'Светлый дуб',color:'#c4a47f'},{id:'walnut',name:'Орех',color:'#896044'},
 {id:'herringbone',name:'Паркет ёлочкой',color:'#b98e65'},{id:'ash',name:'Ясень',color:'#b9b5a4'},
 {id:'stone',name:'Камень',color:'#c5bdb0'},{id:'marble',name:'Мрамор',color:'#eee8dd'},
 {id:'darktile',name:'Тёмная плитка',color:'#66615d'},{id:'terrazzo',name:'Терраццо',color:'#d3c5b5'},
 {id:'concrete',name:'Микроцемент',color:'#a7a39e'}, {id:'travertine',name:'Травертин',color:'#d5bd9e'}, {id:'porcelain',name:'Керамогранит',color:'#d9d3ca'}, {id:'carpet',name:'Ковролин',color:'#b9a998'}
];
const FLOOR=Object.fromEntries(FLOORS.map(f=>[f.id,f.color]));
const FINISHES=[{id:'paint',name:'Краска'},{id:'panel',name:'Панели'},{id:'tile',name:'Плитка'},{id:'plaster',name:'Штукатурка'},{id:'woodwall',name:'Дерево'},{id:'wallpaper',name:'Обои'}];
const OBJECT_COLORS=[
 {id:'auto',name:'По палитре комнаты',color:'#c8b49c'},
 {id:'white',name:'Белый',color:'#f1eee6'},
 {id:'cream',name:'Кремовый',color:'#dcc9aa'},
 {id:'oak',name:'Дуб',color:'#ac8059'},
 {id:'walnut',name:'Орех',color:'#785235'},
 {id:'black',name:'Чёрный',color:'#3e3c3a'},
 {id:'green',name:'Шалфей',color:'#849779'},
 {id:'blue',name:'Синий',color:'#6b869e'},
 {id:'rose',name:'Роза',color:'#c09299'},
 {id:'gold',name:'Золотой',color:'#caa34f'}
];
const VARIANTS={
 sofa:[['straight','Прямой'],['corner','Угловой'],['compact','Компактный']],
 chair:[['classic','Классическое'],['lounge','Мягкое глубокое'],['ottoman','Пуф']],
 coffee:[['oval','Овальный'],['round','Круглый'],['rect','Прямоугольный']],
 console:[['legs','На ножках'],['floating','Подвесная'],['closed','Закрытая']],
 tv:[['stand','Телевизор на тумбе'],['wall','Плазма на стене'],['large','Большая настенная']],
 bed:[['double','Двуспальная'],['platform','Низкая платформа'],['single','Односпальная']],
 night:[['legs','На ножках'],['closed','Три ящика']],
 dresser:[['legs','На ножках'],['closed','Закрытый']],
 wardrobe:[['doors','Распашной'],['open','Открытый стеллаж']],
 desk:[['plain','Рабочий стол'],['vanity','Туалетный столик']],
 bench:[['soft','Мягкая'],['wood','Деревянная']],
 floorlamp:[['classic','Абажур'],['arc','Дуговой']],
 plant:[['tall','Высокое'],['round','Компактное']],
 kitchen:[['upper','Верхние шкафы'],['open','Открытые полки'],['minimal','Без верхних шкафов']],
 fridge:[['classic','Двухкамерный'],['french','Две двери']],
 island:[['closed','Остров с хранением'],['bar','Барная стойка']],
 stool:[['backless','Табурет'],['back','Со спинкой']],
 dining:[['round','Круглый'],['rect','Прямоугольный']],
 diningchair:[['wood','Деревянный'],['soft','Мягкий']],
 tub:[['rect','Прямоугольная'],['oval','Овальная отдельно стоящая']],
 vanity:[['double','Две раковины'],['single','Одна раковина'],['floating','Подвесная']],
 shower:[['glass','Стеклянная'],['open','Открытая']],
 toilet:[['floor','Напольный'],['wall','Подвесной'],['square','Современный']],
 washer:[['front','Фронтальная'],['cabinet','Встроенная']],
 hamper:[['basket','Плетёная'],['solid','Закрытая']],
 towel:[['rack','Полотенцедержатель'],['shelf','Полка']],
 fireplace:[['modern','Камин с порталом'],['minimal','Линейный камин']],
 curtains:[['linen','Льняные шторы'],['velvet','Плотные портьеры'],['sheer','Тюль']],
 painting:[['abstract','Абстракция'],['landscape','Пейзаж']],
 pendant:[['dome','Купол'],['triple','Три плафона'],['ring','Кольцо']],
 sidetable:[['round','Круглый'],['square','Квадратный']],
 mirror:[['arch','Арочное'],['round','Круглое'],['rect','Прямоугольное']],
 appliance:[['coffee','Кофемашина'],['microwave','Микроволновая печь']],
 shelving:[['wood','Деревянные полки'],['metal','Металлический каркас']],
 radiator:[['ladder','Лесенка'],['panel','Панель']],
 bidet:[['oval','Овальный'],['square','Прямоугольный']]
};
const ROOMS={
 living:{name:'Гостиная',subtitle:'Зона отдыха',origin:[0,0],wall:'ivory',fabric:'cream',floor:'oak',
  objects:[
   {id:'sofa',name:'Диван',type:'sofa',w:3.15,d:1.22,h:1.03,a:[.62,.55],b:[2.1,.6],move:true},
   {id:'chair',name:'Кресло',type:'chair',w:1.15,d:1.13,h:1.03,a:[4.52,2.2],b:[.44,2.75],move:true},
   {id:'coffee',name:'Журнальный стол',type:'coffee',w:1.68,d:.82,h:.55,a:[2.0,2.27],b:[2.43,2.47],move:true},
   {id:'console',name:'Тумба',type:'console',w:2.6,d:.58,h:.65,a:[1.6,4.02],b:[2.82,4.08],move:true},
   {id:'plant',type:'plant',name:'Растение',w:.62,d:.62,h:1.42,a:[5.03,.32],b:[5.03,.32]},
   {id:'lamp',type:'floorlamp',name:'Торшер',w:.45,d:.45,h:1.78,a:[.2,.38],b:[.2,.38]}
  ],rug:[1.05,1.75,3.9,2.45]},
 bedroom:{name:'Спальня',subtitle:'Пространство для отдыха',origin:[0,5.22],wall:'sand',fabric:'taupe',floor:'oak',
  objects:[
   {id:'bed',name:'Кровать',type:'bed',w:2.45,d:2.7,h:1.06,a:[1.7,.34],b:[2.55,.36],move:true},
   {id:'night',name:'Прикроватная тумба',type:'night',w:.78,d:.68,h:1.08,a:[.68,.66],b:[1.57,.65],move:true},
   {id:'night2',name:'Вторая тумба',type:'night',w:.78,d:.68,h:1.08,a:[4.35,.66],b:[5.15,.65],move:true},
   {id:'bench',name:'Банкетка',type:'bench',w:1.85,d:.64,h:.56,a:[2,3.39],b:[2.8,3.53],move:true},
   {id:'dresser',name:'Комод',type:'dresser',w:1.6,d:.58,h:.97,a:[.28,4.05],b:[.28,4.05],move:true},
   {id:'plant',type:'plant',name:'Растение',w:.55,d:.55,h:1.22,a:[5.02,3.73],b:[.55,2.32]}
  ],rug:[1.15,1.26,3.7,3.1]},
 kitchen:{name:'Кухня',subtitle:'Сердце дома',origin:[6.22,0],wall:'ivory',fabric:'olive',floor:'oak',
  objects:[
   {id:'cabinets',type:'kitchen',name:'Рабочая зона',w:4.45,d:.78,h:2.4,a:[.24,.18],b:[.24,.18]},
   {id:'fridge',type:'fridge',name:'Холодильник',w:.98,d:.82,h:2.2,a:[4.79,.18],b:[4.79,.18]},
   {id:'island',type:'island',name:'Кухонный остров',w:2.34,d:1.12,h:1.08,a:[2.05,2.05],b:[.74,2.10],move:true},
   {id:'stool',type:'stool',name:'Стул',w:.53,d:.53,h:.73,a:[2.35,3.48],b:[.92,3.55],move:true},
   {id:'stool2',type:'stool',name:'Второй стул',w:.53,d:.53,h:.73,a:[3.49,3.48],b:[2.10,3.55],move:true},
   {id:'plant',type:'plant',name:'Растение',w:.55,d:.55,h:1.1,a:[5.15,4.08],b:[5.15,4.08]}
  ],rug:null},
 bath:{name:'Ванная',subtitle:'Личный ритуал',origin:[6.22,5.22],wall:'mist',fabric:'cream',floor:'stone',
  objects:[
   {id:'tub',type:'tub',name:'Ванна',w:2.48,d:1.12,h:.68,a:[.35,.52],b:[.65,.60],move:true},
   {id:'vanity',type:'vanity',name:'Тумба с раковиной',w:2.03,d:.78,h:.98,a:[3.45,.35],b:[3.5,.37],move:true},
   {id:'shower',type:'shower',name:'Душевая',w:1.45,d:1.75,h:2.13,a:[4.05,2.55],b:[4.05,2.55]},
   {id:'toilet',type:'toilet',name:'Унитаз',w:.84,d:1.14,h:1.04,a:[.24,3.30],b:[.24,3.75],move:true},
   {id:'plant',type:'plant',name:'Растение',w:.48,d:.48,h:1.1,a:[.3,2.2],b:[2.7,4.13]}
  ],rug:[2.45,2.32,1.3,1.45]}
};
// Предметы, которые можно дополнительно разместить в каждой комнате.
const extra=(id,type,name,w,d,h,a,b=a)=>({id,type,name,w,d,h,a,b,move:true,optional:true});
ROOMS.living.objects.splice(4,0,{id:'tv',type:'tv',name:'Телевизор',w:1.9,d:.12,h:2.05,a:[3.65,.08],b:[3.65,.08],move:false});
ROOMS.living.objects.push(extra('shelf','wardrobe','Стеллаж',1.25,.48,2.15,[4.55,.22]),extra('pouf','chair','Дополнительный пуф',.85,.85,.7,[.45,2.8]),extra('side','coffee','Приставной столик',.72,.68,.53,[.25,1.95]),extra('desk','desk','Рабочий стол',1.5,.67,.83,[4.25,4.05]),extra('plant2','plant','Второе растение',.5,.5,1.0,[.3,4.25]));
ROOMS.bedroom.objects.push(extra('wardrobe','wardrobe','Шкаф',1.65,.65,2.25,[.3,.25]),extra('desk','desk','Туалетный столик',1.4,.62,.85,[4.35,3.8]),extra('chair','chair','Кресло',1.0,1.0,1.03,[.35,2.75]),extra('lamp','floorlamp','Торшер',.45,.45,1.78,[5.15,4.1]),extra('shelf','wardrobe','Стеллаж',.8,.46,1.9,[4.9,2.2]));
ROOMS.kitchen.objects.push(extra('table','dining','Обеденный стол',1.9,1.25,.83,[.55,2.77]),extra('chair','diningchair','Обеденный стул',.6,.64,1.0,[.65,4.18]),extra('chair2','diningchair','Второй обеденный стул',.6,.64,1.0,[1.78,4.18]),extra('stool3','stool','Третий барный стул',.53,.53,.87,[4.45,3.5]),extra('shelf','sideboard','Буфет-витрина',1.36,.52,1.72,[.18,3.8]));
ROOMS.bath.objects.push(extra('washer','washer','Стиральная машина',.82,.79,1.02,[.27,1.9]),extra('hamper','hamper','Корзина для белья',.64,.68,.83,[2.2,3.9]),extra('towel','towel','Держатель полотенец',.83,.28,1.58,[2.2,.22]),extra('cabinet','wardrobe','Пенал',.75,.56,2.12,[5.1,.3]),extra('plant2','plant','Второе растение',.48,.48,.95,[.3,4.28]));
ROOMS.living.objects.push(extra('fireplace','fireplace','Камин',1.66,.51,1.15,[.18,3.9]),extra('curtains','curtains','Шторы',2.6,.25,2.43,[.55,.13]),extra('picture','painting','Картина',1.1,.11,2.12,[4.01,.13]),extra('pendant','pendant','Люстра',1.12,.75,2.52,[2.35,2.0]),extra('side2','sidetable','Боковой столик',.52,.52,.66,[.38,2.2]));
ROOMS.bedroom.objects.push(extra('curtains','curtains','Шторы',1.75,.25,2.43,[3.94,.13]),extra('mirror','mirror','Напольное зеркало',.75,.20,2.15,[4.83,3.15]),extra('picture','painting','Картина',1.08,.11,2.12,[.65,.13]),extra('pendant','pendant','Люстра',1.15,.8,2.52,[2.25,2.15]),extra('side','sidetable','Столик',.52,.52,.66,[.42,2.4]));
ROOMS.kitchen.objects.push(extra('coffee','appliance','Кофемашина',.46,.43,1.18,[1.3,1.2]),extra('microwave','appliance','Микроволновая печь',.67,.52,1.06,[.9,1.26]),extra('pendant','pendant','Подвесной свет',1.2,.65,2.52,[2.45,2.2]),extra('shelves','shelving','Открытые полки',1.2,.38,2.12,[.19,3.1]),extra('side','sidetable','Дополнительный столик',.65,.60,.77,[4.75,3.85]));
ROOMS.bath.objects.push(extra('mirror','mirror','Зеркало',.76,.16,2.12,[4.05,.18]),extra('radiator','radiator','Полотенцесушитель',.72,.22,1.7,[.28,2.3]),extra('dryer','dryer','Сушильная машина',.82,.79,1.02,[.35,1.9]),extra('shelves','shelving','Полки для хранения',.9,.36,1.80,[.4,4.0]));
VARIANTS.floorvase=[['ceramic','Керамика'],['glass','Стекло'],['ribbed','Рельефная']];
VARIANTS.screen=[['wood','Рейки'],['fabric','Текстиль']];
VARIANTS.cushions=[['round','Круглая'],['square','Квадратная']];
VARIANTS.sconce=[['globe','Шар'],['tube','Цилиндр']];
VARIANTS.basket=[['woven','Плетёная'],['fabric','Тканевая']];
ROOMS.living.objects.push(extra('vase','floorvase','Напольная ваза',.39,.39,.85,[.30,4.22]),extra('screen','screen','Ширма',1.4,.34,1.75,[4.25,3.90]),extra('cushion','cushions','Напольная подушка',.7,.7,.24,[1.28,3.75]),extra('sconce','sconce','Настенное бра',.27,.23,1.94,[4.5,.15]),extra('basket','basket','Корзина',.55,.52,.62,[1.3,.45]),extra('sideboard','sideboard','Сервант-витрина',1.52,.48,1.77,[4.1,.15]));
ROOMS.bedroom.objects.push(extra('vase','floorvase','Напольная ваза',.38,.38,.85,[.45,3.3]),extra('screen','screen','Ширма',1.40,.34,1.75,[4.2,3.92]),extra('cushion','cushions','Подушка для отдыха',.67,.67,.24,[1.3,3.7]),extra('basket','basket','Корзина для пледа',.58,.56,.64,[4.4,3.2]),extra('sconce','sconce','Бра',.27,.25,1.90,[1.1,.12]));
ROOMS.kitchen.objects.push(extra('vase','floorvase','Декоративная ваза',.32,.32,.66,[5.2,4.25]),extra('basket','basket','Корзина',.58,.56,.60,[.5,3.3]),extra('sconce','sconce','Бра',.28,.24,1.85,[2.4,.15]),extra('cabinet','console','Буфет-тумба',1.4,.55,.72,[.25,3.7]));
ROOMS.bath.objects.push(extra('vase','floorvase','Ваза с ветвями',.37,.37,.79,[.25,4.2]),extra('basket2','basket','Корзина для полотенец',.52,.51,.62,[2.3,3.5]),extra('sconce','sconce','Светильник у зеркала',.27,.22,1.85,[4.4,.15]),extra('stool','stool','Табурет для ванной',.52,.51,.62,[2.2,2.1]));
for(const r of Object.values(ROOMS)) for(const o of r.objects)o.move=true;
VARIANTS.sideboard=[['glass','Витрина со стеклом'],['closed','Закрытый сервант']];
VARIANTS.officechair=[['ergonomic','Эргономичное кресло'],['compact','Компактное кресло']];
VARIANTS.dryer=[['front','Отдельностоящая'],['cabinet','Встроенная']];
ROOMS.bath.objects.push(extra('laundryShelf','shelving','Полка для бытовой химии',.8,.3,1.7,[3.5,.2]));
ROOMS.living.objects.push(extra('readingLamp','floorlamp','Лампа для чтения',.4,.4,1.5,[4.6,3.8]));
const ROOM_TEMPLATES=clone(ROOMS);
for(const [id,r] of Object.entries(ROOM_TEMPLATES)){r.kind=id;r.size=[6,5];r.door='bottom';r.window=id==='bath'?'none':'top';}
function makeRoom(type,name,size,origin){
 const base=type==='office'||type==='entry'?'living':type==='dining'?'kitchen':type;
 const r=clone(ROOM_TEMPLATES[base]);r.kind=base;r.origin=[...origin];r.size=[...size];r.name=name||r.name;
 if(type==='bath')r.rug=[2.45,2.32,1.3,1.45];
 if(type==='kitchen')r.rug=[1.5,3.1,2.6,.85];
 if(type==='office'||type==='entry'||type==='dining'){
  r.kind=type;r.window=type==='entry'?'none':'top';r.rug=type==='entry'?[2.0,1.7,2.1,1.5]:type==='dining'?[1.0,1.1,4.0,3.1]:r.rug;
  const allowed=type==='office'?['desk','chair','shelf','lamp','plant','curtains','picture','side','sconce','vase','basket']:type==='entry'?['console','plant','shelf','side2','vase','basket','cushion','screen','sconce']:['table','chair','chair2','plant','pendant','shelf','side','vase','basket','cabinet','sconce'];
  r.objects=r.objects.filter(o=>allowed.includes(o.id));
  for(const o of r.objects)o.optional=!((type==='office'&&['desk','chair','shelf','lamp'].includes(o.id))||(type==='entry'&&['console','shelf','basket'].includes(o.id))||(type==='dining'&&['table','chair','chair2','pendant'].includes(o.id)));
  if(type==='entry'){
   const shoe=r.objects.find(o=>o.id==='console');Object.assign(shoe,{name:'Обувница',w:1.12,d:.39,h:.83,a:[2.1,.35],b:[2.1,.35],optional:false});
   const shelf=r.objects.find(o=>o.id==='shelf');Object.assign(shelf,{name:'Стеллаж для сумок',w:.78,d:.35,h:1.85,optional:true});
   r.objects.push(extra('wardrobe','wardrobe','Шкаф для верхней одежды',1.76,.65,2.24,[4.6,.35]),extra('mirror','mirror','Зеркало',.8,.15,2.14,[3.4,.2]),extra('bench','bench','Скамья',1.18,.46,.56,[.9,.5]));r.objects.find(o=>o.id==='wardrobe').optional=false;r.objects.at(-1).optional=false;
  }
  if(type==='office'){const chair=r.objects.find(o=>o.id==='chair');Object.assign(chair,{name:'Рабочее кресло',type:'officechair',w:.73,d:.72,h:1.12});r.objects.push(extra('lounge','chair','Кресло для чтения',.98,.95,1.02,[.65,3.15]));}
  if(type==='dining'){const cabinet=r.objects.find(o=>o.id==='cabinet');if(cabinet)Object.assign(cabinet,{name:'Сервант для посуды',type:'sideboard',w:1.48,d:.48,h:1.65});}

 }
 // Adapt template name independently of room type; prior projects stay independent.
 r.door=type==='entry'?'left':'bottom';r.doorAt=type==='living'||type==='bedroom'?.15:type==='kitchen'?.85:.5;r.windowAt=type==='living'?.30:.5;
 const decorative=type==='living'?['curtains','picture','vase']:type==='bedroom'?['curtains','picture','basket']:type==='bath'?['towel','mirror']:type==='kitchen'?['pendant']:type==='office'?['picture','curtains']:type==='dining'?['pendant']:['mirror'];
 for(const o of r.objects)if(decorative.includes(o.id))o.optional=false;
 return r;
}
const BUILDINGS={
 apartment:{living:[5,4,0,0],kitchen:[3.75,4,5.25,0],entry:[9,2.5,0,4.25],bedroom:[5,3.75,0,7],bath:[3.75,3.75,5.25,7]},
 house:{living:[5,5,0,0],kitchen:[3.75,5,5.25,0],entry:[9,2.5,0,5.25],bedroom:[5,4.5,0,8],bath:[3.75,4.5,5.25,8],office:[3.5,2.5,9.25,5.25]}
};
const ROOM_NAMES={living:'Гостиная',kitchen:'Кухня',bedroom:'Спальня',bath:'Ванная',office:'Кабинет',entry:'Прихожая',dining:'Столовая'};
function replaceRooms(objects){for(const id of Object.keys(ROOMS))delete ROOMS[id];Object.assign(ROOMS,clone(objects));}
function buildingRooms(type){
 const obj={};for(const [id,v] of Object.entries(BUILDINGS[type]||BUILDINGS.apartment)){
  const r=makeRoom(id,ROOM_NAMES[id],v.slice(0,2),v.slice(2));
  if(id==='entry'){r.name='Прихожая и холл';r.door='left';r.window='none';r.doorAt=.5;}
  else if(id==='bedroom'||id==='bath'){r.door='top';r.doorAt=id==='bedroom'?.15:.50;r.window=id==='bath'?'none':'bottom';}
  else if(id==='office'){r.door='left';r.window='right';}
  else {r.doorAt=id==='living'?.15:.85;r.windowAt=id==='living'?.30:.45;}
  obj[id]=r;
 }return obj;
}
const roomSize=r=>r.size||[RW,RD];
function totalArea(){return Object.values(ROOMS).reduce((sum,r)=>sum+roomSize(r)[0]*roomSize(r)[1],0);}
function overlaps(a,size,skip){
 return Object.entries(ROOMS).some(([id,r])=>{if(id===skip)return false;const [x,z]=r.origin,[w,d]=roomSize(r);return a[0]<x+w+.01&&a[0]+size[0]>x-.01&&a[1]<z+d+.01&&a[1]+size[1]>z-.01;});
}
function locationAvailable(origin,size,skip){return origin[0]>=0&&origin[1]>=0&&origin[0]+size[0]<=24&&origin[1]+size[1]<=18&&!overlaps(origin,size,skip);}
function roomPosition(size,skip){for(let z=0;z<=18-size[1];z+=.25)for(let x=0;x<=24-size[0];x+=.25)if(locationAvailable([x,z],size,skip))return [x,z];return null;}
const defaultVariant=o=>o.id==='microwave'?'microwave':o.id==='pouf'?'ottoman':o.id==='desk'&&o.name==='Туалетный столик'?'vanity':o.type==='wardrobe'&&o.name.includes('Стеллаж')?'open':(VARIANTS[o.type]?.[0]?.[0]||'default');
const defaultColor=o=>o.type==='toilet'?'white':'auto';
function objectShape(o,variant){
 let w=o.w,d=o.d,h=o.h;
 if(o.type==='sofa'&&variant==='corner') d=Math.max(d,1.88);
 if(o.type==='sofa'&&variant==='compact')w*=.78;
 if(o.type==='chair'&&variant==='ottoman')h=.63;
 if(o.type==='bed'&&variant==='single')w*=.66;
 if(o.type==='coffee'&&variant==='round')w=d=Math.min(w,d);
 if(o.type==='dining'&&variant==='round')w=d=Math.min(w,d);
 if(o.type==='tv'&&variant==='large')w=2.36;
 return {...o,w,d,h};
}
const getObject=(room,id)=>ROOMS[room]?.objects.find(o=>o.id===id);
const objectIsVisible=(st,id)=>st.visible[id]===true;
const chosenColor=(st,id)=>OBJECT_COLORS.find(c=>c.id===st.colors[id])?.id==='auto'?null:OBJECT_COLORS.find(c=>c.id===st.colors[id])?.color||null;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const baseState=(id)=>{
 const r=ROOMS[id];
 const initial={roomScale:[roomSize(r)[0]/RW,roomSize(r)[1]/RD],roomKind:r.kind,wall:r.wall,fabric:r.fabric,floor:r.floor,texture:'linen',finish:(r.kind||id)==='bath'?'tile':'paint',temperature:'warm',light:80,layout:'a',style:null,rug:!!r.rug,
 visible:Object.fromEntries(r.objects.map(o=>[o.id,!o.optional])),variants:Object.fromEntries(r.objects.map(o=>[o.id,defaultVariant(o)])),colors:Object.fromEntries(r.objects.map(o=>[o.id,defaultColor(o)])),
 angles:Object.fromEntries(r.objects.map(o=>[o.id,defaultAngle(r,o)])),
 objectTextures:Object.fromEntries(r.objects.map(o=>[o.id,'auto'])),
 positions:Object.fromEntries(r.objects.map(o=>[o.id,[...o.a]]))};
 applyLayout({[id]:initial},id,'a');return initial;
};
const makeStates=()=>Object.fromEntries(Object.keys(ROOMS).map(id=>[id,baseState(id)]));
const rgb=hex=>{
 const value=hex.replace('#',''); let a=value;
 if(a.length===3)a=a.split('').map(c=>c+c).join('');
 return [parseInt(a.slice(0,2),16),parseInt(a.slice(2,4),16),parseInt(a.slice(4,6),16)];
};
function color(hex,factor=1,add=[0,0,0]){
 const a=rgb(hex).map((c,i)=>clamp(Math.round(c*factor+add[i]),0,255));
 return 'rgb('+a.join(',')+')';
}
function path(ctx,pts){
 ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
}
function bounds(pts){return {x0:Math.min(...pts.map(p=>p[0])),x1:Math.max(...pts.map(p=>p[0])),y0:Math.min(...pts.map(p=>p[1])),y1:Math.max(...pts.map(p=>p[1]))};}
function hitPolygon(p,pts){let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [xi,yi]=pts[i],[xj,yj]=pts[j];if((yi>p[1])!==(yj>p[1])&&p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi)inside=!inside;}return inside;}

const textureCache=new WeakMap(),nativeTextureCache=new WeakMap();
function getTexture(ctx,kind){
 const source=textureImages[kind==='concrete'?'plaster':kind];
 if(source?.complete&&source.naturalWidth){try{let cache=nativeTextureCache.get(ctx);if(!cache){cache=new Map();nativeTextureCache.set(ctx,cache);}if(cache.has(kind))return cache.get(kind);const native=ctx.createPattern(source,'repeat');if(native){if(typeof DOMMatrix!=='undefined'&&native.setTransform)native.setTransform(new DOMMatrix().scale(kind==='wood'||kind==='stone'||kind==='marble'?.57:.34));cache.set(kind,native);return native;}}catch(e){}}
 let cache=textureCache.get(ctx);if(!cache){cache=new Map();textureCache.set(ctx,cache);}if(cache.has(kind))return cache.get(kind);
 try{
   const tile=typeof document!=='undefined'?document.createElement('canvas'):new ctx.canvas.constructor(88,88);tile.width=88;tile.height=88;
   const t=tile.getContext('2d'),data=t.createImageData(88,88);let seed=9281;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
   for(let y=0;y<88;y++)for(let x=0;x<88;x++){
     const n=(y*88+x)*4,noise=rnd(),wood=kind==='wood',boucle=kind==='boucle'||kind==='wool',velvet=kind==='velvet'||kind==='silk',linen=kind==='linen'||kind==='cotton'||kind==='basket';
     let signal=wood?Math.sin(x*2.63+Math.sin(y*.06)*.83)*.26+(noise-.5)*.32:boucle?(Math.sin(x*1.9)*Math.sin(y*2.2)*.35+(noise-.5)*.68):velvet?Math.sin(y*2.8)*.24+(noise-.5)*.45:linen?(Math.sin(x*2.7)+Math.sin(y*2.7))*.24+(noise-.5)*.38:(noise-.5)*.8;
     if(kind==='leather')signal=(Math.sin(x*1.17+Math.sin(y*.4))*Math.sin(y*1.38)*.14+(noise-.5)*.55);
     if(kind==='basket')signal=(Math.sin(x*1.55)+Math.sin(y*1.55))*.31+(noise-.5)*.22;
     if(kind==='marble')signal=(noise-.5)*.18+Math.sin((x+y*.7+Math.sin(y*.13)*3)*.28)*.15;
     const dark=signal<0;data.data[n]=dark?45:255;data.data[n+1]=dark?33:240;data.data[n+2]=dark?24:220;
     data.data[n+3]=Math.min(64,Math.abs(signal)*(wood?29:boucle?75:velvet?40:linen?61:39));
   }
   t.putImageData(data,0,0);
   const pattern=ctx.createPattern(tile,'repeat');cache.set(kind,pattern);return pattern;
 }catch(e){cache.set(kind,null);return null;}
}

/* Рендерер доступен отдельно для проверки геометрии, а не только в интерфейсе. */
function rugGeometry(r,st){const [x,z,w,d]=r.rug;const k=st.rugScale||1,ww=Math.min(RW-.2,w*k),dd=Math.min(RD-.2,d*k);return [st.rugX==null?clamp(x,0,RW-ww):(RW-ww)*st.rugX,st.rugZ==null?clamp(z,0,RD-dd):(RD-dd)*st.rugZ,ww,dd];}
function renderModel(ctx,width,height,view,states,selected=null,options={}){
  const overview=view==='overview', yaw=options.yaw??.62,elev=options.elev??.56, s=Math.sin(yaw),c=Math.cos(yaw),se=Math.sin(elev),ce=Math.cos(elev);
  const rooms=overview?Object.keys(ROOMS):[view];
  const extent=overview?[Math.max(...rooms.map(id=>ROOMS[id].origin[0]+roomSize(ROOMS[id])[0])),Math.max(...rooms.map(id=>ROOMS[id].origin[1]+roomSize(ROOMS[id])[1])),2.68]:[...roomSize(ROOMS[view]),2.85];
  const raw=(x,y,z)=>[x*c-z*s,(x*s+z*c)*se-y*ce];
  const extPts=[];for(const x of[0,extent[0]])for(const z of[0,extent[1]])for(const y of[0,extent[2]])extPts.push(raw(x,y,z));
  const ext=bounds(extPts),pad=overview?Math.max(18,width*.042):Math.max(22,width*.056);
  const scale=Math.min((width-pad*2)/(ext.x1-ext.x0),(height-pad*2)/(ext.y1-ext.y0))*(options.zoom||1);
  const ox=width/2-(ext.x0+ext.x1)*scale/2,oy=height/2-(ext.y0+ext.y1)*scale/2+(overview?9:4);
  const project=(x,y,z)=>{const q=raw(x,y,z);return [ox+q[0]*scale,oy+q[1]*scale];};
  const depth=(x,z)=>x*s+z*c;
  const scene={rooms:[],hits:[],scale,yaw,elev,project,sx:overview?1:roomSize(ROOMS[view])[0]/RW,sz:overview?1:roomSize(ROOMS[view])[1]/RD};
  ctx.clearRect(0,0,width,height);
  const bg=ctx.createLinearGradient(0,0,width,height);bg.addColorStop(0,'#f4efe6');bg.addColorStop(.55,'#e7dfd2');bg.addColorStop(1,'#c9b9a6');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
  // Discreet architectural grid on the presentation board.
  ctx.save();ctx.strokeStyle='rgba(118,86,62,.075)';ctx.lineWidth=.65;
  for(let i=0;i<width;i+=28){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,height);ctx.stroke();}
  for(let i=0;i<height;i+=28){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(width,i);ctx.stroke();}ctx.restore();
  function renderRoom(id){
   const r=ROOMS[id],state=states[id],o=overview?r.origin:[0,0],X=o[0],Z=o[1],kind=r.kind||id,sx=roomSize(r)[0]/RW,sz=roomSize(r)[1]/RD;
   const ambient=.42+state.light/100*.60, warmth=state.temperature==='warm'?[11,4,-5]:state.temperature==='day'?[0,4,8]:[3,2,1];
   const wall=WALLS.find(x=>x.id===state.wall)?.color||WALLS[0].color;
   const fabric=FABRICS.find(x=>x.id===state.fabric)?.color||FABRICS[0].color;
   const roomWood=state.floor==='walnut'?'#825d42':'#a9825c';
   let transform=null;
   const P=(x,y,z)=>{
     if(transform){const dx=x-transform.x,dz=z-transform.z;x=transform.x+(dx*transform.cos-dz*transform.sin)*transform.unit/sx;z=transform.z+(dx*transform.sin+dz*transform.cos)*transform.unit/sz;}
     return project(x*sx+X,y,z*sz+Z);
   };
   const localView=()=>transform?[s*transform.cos+c*transform.sin,-s*transform.sin+c*transform.cos]:[s,c];
   const poly=(verts,fill,shade=1,texture=null,stroke=true)=>{
     const pts=verts.map(v=>P(...v));path(ctx,pts);
     const b=bounds(pts),base=typeof fill==='string'&&fill[0]==='#';
     if(base&&b.y1-b.y0>3&&b.x1-b.x0>3){
       const gradient=ctx.createLinearGradient(b.x0,b.y0,b.x1,b.y1);
       gradient.addColorStop(0,color(fill,ambient*shade*(texture==='wood'?1.055:1.15),warmth));
       gradient.addColorStop(.46,color(fill,ambient*shade,warmth));
       gradient.addColorStop(1,color(fill,ambient*shade*(texture==='wood'?.94:.86),warmth));
       ctx.fillStyle=gradient;
     }else ctx.fillStyle=base?color(fill,ambient*shade,warmth):fill;
     ctx.fill();if(stroke){ctx.strokeStyle='rgba(54,37,26,.14)';ctx.lineWidth=Math.max(.3,scale*.0045);ctx.lineJoin='round';ctx.stroke();}
     if(texture&&scale>19&&b.x1-b.x0>3&&b.y1-b.y0>3){
       ctx.save();path(ctx,pts);ctx.clip();
       let pattern=getTexture(ctx,texture);
       if(pattern){ctx.save();ctx.globalAlpha=texture==='plaster'?.23:texture==='wood'?.68:texture==='marble'||texture==='stone'?.62:.55;ctx.fillStyle=pattern;ctx.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);ctx.restore();}
       else {ctx.strokeStyle='rgba(71,48,30,.11)';ctx.lineWidth=.45;for(let i=b.x0-b.y1;i<b.x1-b.y0;i+=3){ctx.beginPath();ctx.moveTo(i+b.y0,b.y0);ctx.lineTo(i+b.y1,b.y1);ctx.stroke();}}
       if(['velvet','silk','leather'].includes(texture)){const g=ctx.createLinearGradient(b.x0,b.y0,b.x1,b.y1);g.addColorStop(0,'rgba(255,248,226,.18)');g.addColorStop(.5,'rgba(255,248,226,.035)');g.addColorStop(1,'rgba(57,31,25,.13)');ctx.fillStyle=g;ctx.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);}
       ctx.restore();
     }
     return pts;
   };
   const line=(a,b,col='rgba(75,53,37,.32)',wd=1)=>{
     const p=P(...a),q=P(...b);ctx.strokeStyle=col;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke();
   };
   const horiz=(x,z,w,d,y,col,shade=1,texture=null,stroke=true)=>poly([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],col,shade,texture,stroke);
   const box=(x,z,w,d,y,h,col,tex=null)=>{
     if(w<=0||d<=0||h<=0)return;
     const x2=x+w,z2=z+d,y2=y+h,[vx,vz]=localView();
     if(vz>=0)poly([[x,y,z2],[x2,y,z2],[x2,y2,z2],[x,y2,z2]],col,.85,tex);
     else poly([[x2,y,z],[x,y,z],[x,y2,z],[x2,y2,z]],col,.79,tex);
     if(vx>=0)poly([[x2,y,z],[x2,y,z2],[x2,y2,z2],[x2,y2,z]],col,.72,tex);
     else poly([[x,y,z2],[x,y,z],[x,y2,z],[x,y2,z2]],col,.79,tex);
     horiz(x,z,w,d,y2,col,1.06,tex);
   };
   // Soft upholstery: beveled perimeter and raised seam, not cubic blocks.
   const softBox=(x,z,w,d,y,h,col,tex)=>{
     if(w<.075||d<.075||h<.035)return box(x,z,w,d,y,h,col,tex);
     const r=Math.min(w*.15,d*.19,h*.28,.092),base=[[x+r,z],[x+w-r,z],[x+w,z+r],[x+w,z+d-r],[x+w-r,z+d],[x+r,z+d],[x,z+d-r],[x,z+r]],cx=x+w/2,cz=z+d/2;
     const top=base.map(([a,b])=>[cx+(a-cx)*.92,y+h,cz+(b-cz)*.92]);
     const mid=base.map(([a,b])=>[a,y+h-r,b]),bot=base.map(([a,b])=>[a,y+.015,b]),[vx,vz]=localView();
     for(let i=0;i<8;i++){const j=(i+1)%8,mx=(base[i][0]+base[j][0])/2-cx,mz=(base[i][1]+base[j][1])/2-cz;if(mx*vx+mz*vz<-.001)continue;poly([bot[i],bot[j],mid[j],mid[i]],col,.80+Math.abs(mx)/(w+.01)*.13,tex);poly([mid[i],mid[j],top[j],top[i]],col,.96,tex,false);}
     poly(top,col,1.065,tex);
     const seam=top.map(([a,yy,b])=>[cx+(a-cx)*.96,yy+.003,cz+(b-cz)*.96]);
     ctx.save();path(ctx,seam.map(v=>P(...v)));ctx.strokeStyle='rgba(74,49,34,.18)';ctx.lineWidth=Math.max(.38,scale*.007);ctx.stroke();ctx.restore();
   };
   const circle=(x,z,rx,rz,y)=>Array.from({length:24},(_,i)=>[x+rx*Math.cos(i*PI/12),y,z+rz*Math.sin(i*PI/12)]);
   const cylinder=(x,z,rx,rz,y,h,col)=>{
     const top=circle(x,z,rx,rz,y+h),bottom=circle(x,z,rx,rz,y);
     for(let i=0;i<24;i++){const j=(i+1)%24,angle=(i+.5)*PI/12;if(Math.cos(angle)*localView()[0]+Math.sin(angle)*localView()[1]>0)poly([bottom[i],bottom[j],top[j],top[i]],col,.75+.12*Math.sin(angle),null,false);}
     poly(top,col,1.08);
   };
   const glow=(x,y,z,radius,power=.5,white=false)=>{
     const p=P(x,y,z),rr=Math.max(2,radius*scale);const g=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],rr);
     const a=(state.light/100)*power;
     g.addColorStop(0,white?'rgba(255,248,230,'+a+')':'rgba(255,184,95,'+a+')');g.addColorStop(1,'rgba(255,180,95,0)');
     ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=g;ctx.fillRect(p[0]-rr,p[1]-rr,rr*2,rr*2);ctx.restore();
   };
   const frontRect=(x,y,w,h,z,fill,shade=1,stroke=true)=>transform&&localView()[1]<-.01?[]:poly([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],fill,shade,null,stroke);
   const leftRect=(z,y,d,h,x,fill,shade=1,stroke=true)=>transform&&localView()[0]<-.01?[]:poly([[x,y,z],[x,y,z+d],[x,y+h,z+d],[x,y+h,z]],fill,shade,null,stroke);
   const foot=(x,z,w,d,y=.025)=>box(x,z,w,d,y,.12,'#58463a');
   const shadow=(x,z,w,d)=>{
     const pts=[[x-.07,.011,z-.06],[x+w+.1,.011,z-.06],[x+w+.1,.011,z+d+.1],[x-.07,.011,z+d+.1]].map(v=>P(...v));
     ctx.save();ctx.shadowColor='rgba(35,23,15,.36)';ctx.shadowBlur=Math.max(3,scale*.17);ctx.shadowOffsetY=scale*.025;path(ctx,pts);ctx.fillStyle='rgba(65,41,24,.17)';ctx.fill();ctx.restore();
   };
   // Floor slab and soft shadow.
   const slab=[P(-.08,-.13,-.08),P(RW+.08,-.13,-.08),P(RW+.08,-.13,RD+.08),P(-.08,-.13,RD+.08)];
   ctx.save();ctx.shadowColor='rgba(50,29,18,.29)';ctx.shadowBlur=scale*.25;ctx.shadowOffsetY=scale*.09;path(ctx,slab);ctx.fillStyle='#9f8270';ctx.fill();ctx.restore();
   box(-.09,-.09,RW+.18,RD+.18,-.12,.12,'#a98b72');
   const fl=FLOOR[state.floor]||FLOOR.oak;horiz(0,0,RW,RD,.005,fl,1);
   if(['stone','marble','darktile','terrazzo','travertine','porcelain'].includes(state.floor)){
     for(let x=0;x<RW;x+=1)for(let z=0;z<RD;z+=1)horiz(x,z,Math.min(.99,RW-x),Math.min(.99,RD-z),.008,fl,((x+z)%3===0?1.04:.98),state.floor==='marble'?'marble':'stone',true);
     if(state.floor==='marble')for(let i=0;i<12;i++){const a=i*.49;line([a,.012,0],[Math.min(a+1.3,RW),.012,Math.min(2.1,RD)],'rgba(130,126,123,.23)',Math.max(.5,scale*.009));}
     if(state.floor==='terrazzo')for(let i=0;i<120;i++){const x=.12+((i*1.73)%5.76),z=.12+((i*2.31)%4.76);horiz(x,z,.052,.045,.013,['#876c5d','#a37869','#7e8881','#e5dac8'][i%4],1,null,false);}
   }else if(state.floor==='carpet'){horiz(0,0,RW,RD,.008,fl,1,'wool',false);
   }else if(state.floor==='concrete'){horiz(0,0,RW,RD,.008,fl,1,'plaster',false);
     for(let i=0;i<40;i++){const x=.15+((i*1.87)%5.5),z=.15+((i*1.15)%4.5);horiz(x,z,.25,.19,.008,fl,i%2?.98:1.02,null,false);}
   }else if(state.floor==='herringbone'){
     for(let z=0,i=0;z<RD;z+=.42,i++)for(let x=0,j=0;x<RW;x+=.82,j++){const w=Math.min(.82,RW-x),d=Math.min(.42,RD-z);horiz(x,z,w,d,.009,fl,(i+j)%2?1.045:.95,null,true);line([x,.013,z+((i+j)%2?d:0)],[x+w,.013,z+((i+j)%2?0:d)],'rgba(88,60,36,.30)',.7);}
   }else{
     for(let x=0,i=0;x<RW;x+=.39,i++){
       const w=Math.min(.39,RW-x);horiz(x,0,w,RD,.008,fl,[.97,1.03,.94,1.01][i%4],'wood',false);
       line([x,.01,0],[x,.01,RD],'rgba(74,46,28,.20)',.6);
       for(let z=(i%3)*.52+.68;z<RD;z+=1.65)line([x,.011,z],[x+w,.011,z],'rgba(64,43,31,.21)',.55);
     }
   }
   // Subtle contact shadows along the skirting boards.
   for(let k=0;k<5;k++){const z=k*.045,x=k*.045;horiz(0,z,RW,.045,.016,'rgba(59,38,23,'+(.14-k*.023)+')',1,null,false);horiz(x,0,.045,RD,.016,'rgba(59,38,23,'+(.15-k*.024)+')',1,null,false);}
   // Two cutaway walls. Low dividers in the overview, full-height walls inside a room.
   const wh=overview?(kind==='entry'?2.15:1.45):2.68;
   const wallTV=kind==='living'&&objectIsVisible(state,'tv')&&state.variants.tv!=='stand';
   const backWall=overview&&(kind==='kitchen'||wallTV)?2.40:wh;
   poly([[0,0,0],[RW,0,0],[RW,backWall,0],[0,backWall,0]],wall,1.04,state.finish==='plaster'?'plaster':null,false);
   poly([[0,0,0],[0,0,RD],[0,wh,RD],[0,wh,0]],wall,.88,state.finish==='plaster'?'plaster':null,false);
   horiz(0,0,RW,.085,backWall,'#e9d4bd',1.05);
   horiz(0,0,.085,RD,wh,'#d9c5af',1);
   frontRect(0,0,RW,.10,.009,'#dbc4ab',.96);
   leftRect(0,0,RD,.10,.009,'#cbb49c',.91);
   if(state.finish==='panel'){
     for(let x=.1;x<RW;x+=.36)frontRect(x,.11,.016,backWall-.15,.012,colorHex(wall,.82),1,false);
     for(let z=.1;z<RD;z+=.36)leftRect(z,.11,.016,wh-.15,.012,colorHex(wall,.82),1,false);
   }else if(state.finish==='tile'){
     for(let x=0;x<RW;x+=.75)for(let y=.1;y<backWall;y+=.55)frontRect(x,y,Math.min(.74,RW-x),Math.min(.54,backWall-y),.012,wall,((x+y)%2<1?1.03:.97));
     for(let z=0;z<RD;z+=.75)for(let y=.1;y<wh;y+=.55)leftRect(z,y,Math.min(.74,RD-z),Math.min(.54,wh-y),.012,wall,.90);
   }else if(state.finish==='woodwall'||state.finish==='wallpaper'){
     const surface=state.finish==='woodwall'?'wood':'linen';poly([[0,.1,.013],[RW,.1,.013],[RW,backWall-.02,.013],[0,backWall-.02,.013]],wall,.99,surface,false);poly([[.013,.1,0],[.013,.1,RD],[.013,wh-.02,RD],[.013,wh-.02,0]],wall,.88,surface,false);
   }else if(state.finish==='plaster'){
     /* The diffuse plaster pattern is applied on the wall surfaces. */
   }
   if(!overview){
    // Window, artwork and mirrors are part of the geometry of each room.
    function windowAt(x,w,y=1.15,h=1.05){
      frontRect(x-.04,y-.045,w+.08,h+.09,.015,'#876b54',.95);
      const pts=[[x+.025,y+.025,.02],[x+w-.025,y+.025,.02],[x+w-.025,y+h-.025,.02],[x+.025,y+h-.025,.02]].map(v=>P(...v));const b=bounds(pts);ctx.save();path(ctx,pts);ctx.clip();const sky=ctx.createLinearGradient(0,b.y0,0,b.y1);sky.addColorStop(0,state.temperature==='day'?'#a7c9d8':'#c8b397');sky.addColorStop(.65,'#e6e0cd');sky.addColorStop(1,'#8a9b82');ctx.fillStyle=sky;ctx.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);
      for(let i=0;i<11;i++){const xx=b.x0+(b.x1-b.x0)*(i+.5)/11,yy=b.y1-(b.y1-b.y0)*(.15+.15*Math.sin(i*2.5));ctx.fillStyle=i%2?'#70857475':'#536d5e76';ctx.beginPath();ctx.ellipse(xx,yy,(b.x1-b.x0)*.12,(b.y1-b.y0)*.25,0,0,PI*2);ctx.fill();}ctx.restore();
      if(state.light>35){const alpha=state.temperature==='day'?.20:.09;poly([[x,.034,.12],[x+w,.034,.12],[Math.min(RW,x+w+1.2),.034,3.45],[Math.min(RW,x+1.2),.034,3.45]],'rgba(255,244,207,'+alpha+')',1,null,false);}
      for(let j=1;j<3;j++)frontRect(x+w*j/3-.018,y,.036,h,.022,'#e4d1bc',1.04);
      frontRect(x,y+h*.5-.015,w,.03,.022,'#e4d1bc',1.04);
      horiz(x-.08,-.015,w+.16,.17,y-.04,'#e7d2bb',1.05);
    }
    const win=r.window??(kind==='bath'?'none':'top'),door=r.door||'bottom';
    if(win==='top'){
      const ww=Math.min(3,1.6/roomSize(r)[0]*RW),xx=clamp(RW*(r.windowAt??.5)-ww/2,.07,RW-ww-.07);
      windowAt(xx,ww,kind==='kitchen'?1.26:1.10,kind==='kitchen'?.92:1.14);
    }else if(win==='left'){const ww=Math.min(3,1.6/roomSize(r)[1]*RD),zz=clamp(RD*(r.windowAt??.5)-ww/2,.07,RD-ww-.07);
      leftRect(zz,1.10,ww,1.22,.017,'#8e755d');leftRect(zz+.07,1.17,ww-.14,1.08,.021,state.temperature==='day'?'#c9d9d9':'#e4d2b6',1.1);for(const z of[zz+ww/3,zz+ww*2/3])leftRect(z,1.17,.035,1.08,.024,'#e5d2b6',1.1);}
    if(win==='right'||win==='bottom'){
      const hs=win==='bottom',span=hs?RW:RD,meters=hs?roomSize(r)[0]:roomSize(r)[1],len=Math.min(span*.58,1.6/meters*span),a=clamp(span*(r.windowAt??.5)-len/2,.05,span-len-.05),y=1.06,h=1.13;
      const surface=(u,v,yy,hh,col)=>hs?frontRect(u,yy,v,hh,RD-.025,col,1.02):leftRect(u,yy,v,hh,RW-.025,col,1.02);
      if(hs)horiz(a,RD-.07,len,.07,.035,'#7c9da5');else horiz(RW-.07,a,.07,len,.035,'#7c9da5');
      surface(a,.055,y,h,'#bcab95');surface(a+len-.055,.055,y,h,'#bcab95');surface(a,len,y,.055,'#bcab95');surface(a,len,y+h-.055,.055,'#bcab95');
      surface(a+.055,len-.11,y+.055,h-.11,'rgba(179,210,215,.19)');surface(a+len/2-.022,.044,y,h,'#dfd0bb');
    }
    if(door==='top'){const f=doorClearance(r),xx=f.cx-f.w/2;frontRect(xx,0,f.w,2.1,.025,'#846951',.99);frontRect(xx+.08,.045,f.w-.16,2.01,.032,'#c8ad8e',1.05);frontRect(xx+.13,.93,.12,.035,.037,'#604c3a');}
    if(door==='left'){const f=doorClearance(r),zz=f.cz-f.d/2;leftRect(zz,0,f.d,2.10,.025,'#846951');leftRect(zz+.08,.045,f.d-.16,2.01,.032,'#c8ad8e',1.03);leftRect(zz+.15,.98,.14,.035,.045,'#66513d');}
    if(door==='bottom'||door==='right'){const f=doorClearance(r);if(door==='bottom')horiz(f.cx-f.w/2,RD-.075,f.w,.075,.03,'#81614b');else horiz(RW-.075,f.cz-f.d/2,.075,f.d,.03,'#81614b');}

   }
   if(overview&&kind==='entry'&&r.door==='left'){const f=doorClearance(r),z=f.cz-f.d/2;leftRect(z,0,f.d,1.85,.025,'#6e4932');leftRect(z+.07,.06,f.d-.14,1.73,.04,'#b28c65');leftRect(z+.13,.83,.09,.08,.05,'#e6c99c');}
   if(overview&&r.door!=='none'){const f=doorClearance(r);if(f){if(r.door==='top')horiz(f.cx-f.w/2,0,f.w,.085,.045,'#896348');else if(r.door==='bottom')horiz(f.cx-f.w/2,RD-.085,f.w,.085,.045,'#896348');else if(r.door==='left')horiz(0,f.cz-f.d/2,.085,f.d,.045,'#896348');else horiz(RW-.085,f.cz-f.d/2,.085,f.d,.045,'#896348');}}
   // Interior textile on the floor.
   if(r.rug&&state.rug){const [x,z,w,d]=rugGeometry(r,state);if(!overview)scene.rugHit=[P(x,.028,z),P(x+w,.028,z),P(x+w,.028,z+d),P(x,.028,z+d)];const rc=state.rugColor||fabric;horiz(x,z,w,d,.025,rc,.96,state.texture);horiz(x+.13,z+.13,w-.26,d-.26,.028,rc,1.035,state.texture);for(let i=.08;i<w;i+=.13){line([x+i,.029,z],[x+i,.029,z-.065],'rgba(225,207,186,.8)',.9);line([x+i,.029,z+d],[x+i,.029,z+d+.065],'rgba(225,207,186,.8)',.9);}}
   // Lamps cast soft warm or neutral pools; the slider changes actual canvas colors.
   const lightPower=state.light/100;
   if(lightPower>.02){
     ctx.save();const fp=[P(0,.021,0),P(RW,.021,0),P(RW,.021,RD),P(0,.021,RD)];path(ctx,fp);ctx.clip();glow(RW*.55,.04,RD*.51,2.7,state.temperature==='warm'?.25:.20,state.temperature==='day');ctx.restore();
   }
   const list=r.objects.filter(obj=>objectIsVisible(state,obj.id)&&(!overview||obj.type!=='pendant')&&!(obj.id==='tv'&&obj.type==='tv'&&state.variants.tv==='stand'&&objectIsVisible(state,'console'))).map(obj=>({obj:objectShape(obj,state.variants[obj.id]),pos:state.positions[obj.id]||obj.a}))
     .sort((a,b)=>depth((a.pos[0]+a.obj.w*.5)*sx,(a.pos[1]+a.obj.d*.5)*sz)-depth((b.pos[0]+b.obj.w*.5)*sx,(b.pos[1]+b.obj.d*.5)*sz));
   for(const {obj:f,pos} of list){
     let [x,z]=pos,w=f.w,d=f.d;
     const rotation=(state.angles[f.id]||0)*PI/180;
     transform={x:x+w/2,z:z+d/2,cos:Math.cos(rotation),sin:Math.sin(rotation),unit:furnitureUnit(state,f)};
     const variant=state.variants[f.id],custom=chosenColor(state,f.id),wood=custom||roomWood,upholstery=custom||fabric,objTexture=state.objectTextures[f.id]&&state.objectTextures[f.id]!=='auto'?state.objectTextures[f.id]:state.texture;
     if(f.type!=='tv')shadow(x,z,w,d);

     const B=(a,b,ww,dd,y,h,col,tex)=>box(x+a,z+b,ww,dd,y,h,col,tex);
     const C=(a,b,rx,rz,y,h,col)=>cylinder(x+a,z+b,rx,rz,y,h,col);
     const F=(a,b,ww,dd,y,col,shade=1,tex=null)=>horiz(x+a,z+b,ww,dd,y,col,shade,tex);
     const feet=()=>{for(const a of[.08,w-.16])for(const b of[.08,d-.16])foot(x+a,z+b,.08,.08);};
     const cush=(a,b,ww,dd,y,h,col=upholstery)=>softBox(x+a,z+b,ww,dd,y,h,col,objTexture);
     switch(f.type){
      case 'sofa':case 'chair':{
       if(variant==='ottoman'){feet();cush(.025,.025,w-.05,d-.05,.13,.46);break;}
       if(variant==='corner'){d=1.22;feet();cush(.035,.04,w-.07,d-.08,.13,.30);B(w-.99,.86,.96,.98,.13,.30,upholstery,objTexture);cush(w-.94,.91,.86,.88,.44,.15);}
       else {feet();cush(.035,.04,w-.07,d-.08,.13,.30);}
       if(variant==='lounge')cush(.12,.28,w-.24,d-.32,.43,.26);

       cush(.08,.045,w-.16,.28,.38,.56,colorHex(upholstery,.91));
       cush(.03,.22,.24,d-.25,.37,.36);cush(w-.27,.22,.24,d-.25,.37,.36);
       const n=f.type==='chair'?1:variant==='compact'?2:3,sw=(w-.55)/n;
       for(let i=0;i<n;i++){cush(.275+i*sw,.34,sw-.025,d-.40,.42,.15);cush(.31+i*sw,.24,sw-.10,.19,.59,.32);}
       if(f.type==='sofa'){cush(.35,.43,.38,.29,.59,.28,'#b28e76');cush(w-.76,.47,.35,.26,.59,.25,'#9da486');const throwColor=colorHex(upholstery,.76);for(let j=0;j<7;j++){cush(w*.45+j*.055,d*.62,.059,.34,.58,.028,throwColor);line([x+w*.45+j*.055,.57,z+d*.92],[x+w*.45+j*.055,.41,z+d*.98],'rgba(110,70,49,.36)',.65);}}
       break;
      }
      case 'coffee':{
       if(variant==='rect'){for(const a of[.10,w-.17])for(const b of[.1,d-.17])B(a,b,.07,.07,.06,.35,wood);B(0,0,w,d,.39,.075,custom||'#bd9b75');}
       else{C(w*.5,d*.5,w*.23,d*.30,.06,.34,wood);C(w*.5,d*.5,w*.50,d*.49,.39,.075,custom||'#bd9b75');}
       B(w*.31,d*.33,.28,.19,.47,.045,'#f3e5d4');C(w*.67,d*.55,.085,.085,.47,.18,'#a28b74');break;
      }
      case 'console':case 'dresser':case 'night':{
       if(variant!=='floating'&&variant!=='closed')feet();if(variant==='closed')B(.025,.025,w-.05,d-.05,.025,.12,wood);B(0,0,w,d,.13,f.type==='dresser'?.7:.46,wood);B(0,0,w,d,f.type==='dresser'?.83:.59,.055,'#dcc4a7');
       if(kind==='entry'&&f.id==='console'){B(.02,.02,w-.04,d-.04,.10,.67,wood,'wood');B(0,0,w,d,.77,.06,'#dfc8ac');for(let i=0;i<2;i++){frontRect(x+.035,.15+i*.3,w-.07,.275,z+d+.007,custom||'#b69b7b');frontRect(x+w*.38,.35+i*.30,w*.24,.025,z+d+.013,'#715744');}break;}
       const h=f.type==='dresser'?.34:.2;
       for(let i=0;i<Math.ceil(w/.7);i++){const ww=w/Math.ceil(w/.7);frontRect(x+i*ww+.055,.23,ww-.11,h,z+d+.005,custom||'#b39273',.95);frontRect(x+i*ww+ww*.35,.23+h*.57,ww*.30,.03,z+d+.009,'#79604c',1.02);}
       if(variant==='closed'&&f.type!=='console'){
         const n=3,hh=(f.type==='dresser'?.62:.40)/n;
         for(let i=0;i<n;i++){const y=.17+i*hh;frontRect(x+.045,y,w-.09,hh-.020,z+d+.015,wood,i%2?.98:1.07);frontRect(x+w*.38,y+hh*.44,w*.24,.025,z+d+.021,'#8f7355');}
       }
       if(f.type==='night'){C(w*.56,d*.50,.07,.07,.64,.22,'#a08060');C(w*.56,d*.50,.15,.15,.86,.19,'#e6d4b9');glow(x+w*.56,1.03,z+d*.5,.58,.34);}
       else if(f.type==='console'){
         if(variant==='closed')frontRect(x+.03,.19,w-.06,.37,z+d+.011,wood,.96);
         if(f.id==='console'&&objectIsVisible(state,'tv')&&state.variants.tv==='stand'){
           B(w*.43,d*.23,w*.14,.24,.65,.06,custom||'#48433b');
           B(w*.12,d*.12,w*.76,.08,.72,.94,chosenColor(state,'tv')||'#363431');B(w*.14,d*.20,w*.72,.015,.75,.88,'#171c20');
         }
       }
       else{C(w*.74,d*.49,.11,.11,.89,.24,'#d9c3ab');}
       break;
      }
      case 'tv':{
       if(variant==='stand'){
         if(f.id==='tv'&&objectIsVisible(state,'console'))break;
         B(.02,0,w,.45,.025,.10,'#48413a');B(w*.45,.13,.10,.10,.12,.4,'#5f5750');B(0,.1,w,.08,.46,.96,custom||'#343230');B(.04,.18,w-.08,.015,.49,.90,'#192127');
       }else{
         const width=w,xx=x;
         B(0,0,width,.095,1.33,1.04,custom||'#393633');
         frontRect(xx+.045,1.375,width-.09,.95,z+.10,'#181d22',1);
         frontRect(xx+.11,2.14,width*.3,.055,z+.11,'#485461',1,false);
       }
       break;
      }
      case 'bed':{
       if(variant!=='platform')feet();B(.02,.04,w-.04,d-.06,.12,.25,wood);cush(.045,.05,w-.09,.19,.34,variant==='platform'?.53:.84);
       cush(.10,.24,w-.20,d-.31,.36,.25,'#f0e4d5');cush(.16,.36,(w-.37)/2,.52,.62,.17,'#faf0de');
       cush(w*.52,.36,(w-.37)/2,.52,.62,.17,'#faf0de');
       cush(.105,.92,w-.21,d-1.0,.63,.10,upholstery);cush(.12,d*.7,w-.24,d*.23,.75,.045,colorHex(upholstery,.79));for(let j=0;j<7;j++){line([x+.15,.806,z+d*.70+j*.035],[x+w-.15,.806,z+d*.70+j*.035],'rgba(89,57,40,.21)',.5);}
       break;
      }
      case 'bench':{
       feet();B(.05,.04,w-.1,d-.08,.12,.18,wood);if(variant==='wood')B(0,0,w,d,.30,.14,wood);else cush(0,0,w,d,.30,.24);break;
      }
      case 'plant':{
       C(w*.5,d*.5,w*.40,d*.40,.02,.40,custom||'#b29b81');C(w*.5,d*.5,w*.32,d*.32,.42,.025,'#694b36');
       const baseX=x+w*.5,baseZ=z+d*.5,hh=(variant==='round'?.96:f.h)-.42;
       for(let i=0;i<17;i++){
        const a=i*2.399,rr=.13+(i%4)*.055,l=.34+(i%7)*.085;
        const px=baseX+Math.cos(a)*rr,pz=baseZ+Math.sin(a)*rr,cy=.43+hh*l;
        line([baseX,.43,baseZ],[px,cy,pz],'rgba(74,95,57,.78)',Math.max(.6,scale*.009));
        const tip=P(px+Math.cos(a)*.18,cy+.14,pz+Math.sin(a)*.18),start=P(px,cy-.05,pz),ctrl1=P(px+Math.cos(a-.8)*.14,cy+.05,pz+Math.sin(a-.8)*.14),ctrl2=P(px+Math.cos(a+.8)*.16,cy+.19,pz+Math.sin(a+.8)*.16);
        ctx.beginPath();ctx.moveTo(...start);ctx.quadraticCurveTo(...ctrl1,...tip);ctx.quadraticCurveTo(...ctrl2,...start);ctx.fillStyle=color(['#5b754e','#72875b','#405f40','#8e9d68'][i%4],ambient,warmth);ctx.fill();
       }
       break;
      }
      case 'floorlamp':{
       C(w*.5,d*.5,.19,.19,.02,.05,wood);C(w*.5,d*.5,.027,.027,.06,1.36,wood);if(variant==='arc'){B(w*.5,d*.5,.28,.035,1.40,.035,wood);C(w*.5+.27,d*.5,.19,.19,1.41,.26,custom||'#e8d2ad');}else C(w*.5,d*.5,.22,.22,1.41,.34,custom||'#e8d2ad');glow(x+w*.5,1.5,z+d*.5,.9,.42);break;
      }
      case 'kitchen':{
       const units=6,uw=w/units;
       for(let i=0;i<units;i++){B(i*uw+.012,0,uw-.025,d,.06,.76,wood);frontRect(x+i*uw+.05,.16,uw-.1,.50,z+d+.003,custom||'#d1b99e',.96);frontRect(x+i*uw+.17,.62,uw-.34,.026,z+d+.008,'#6c5545',1);}
       B(-.015,-.02,w+.03,d+.04,.82,.11,'#e5d5c0');
       B(.44,.17,.63,.40,.93,.025,'#6a665e');B(.52,.21,.47,.32,.957,.013,'#9e9c92');C(.75,.11,.022,.022,.94,.24,'#b6a48c');
       B(w-.96,.17,.67,.42,.935,.025,'#423e39');for(const a of[w-.81,w-.54])for(const b of[.28,.47])C(a,b,.09,.09,.962,.012,'#75716b');
       const windowWidth=Math.min(3,1.6/roomSize(r)[0]*RW),windowStart=clamp(RW*(r.windowAt??.5)-windowWidth/2,.07,RW-windowWidth-.07);
       const physicalLeft=transform.x-w*transform.unit/(2*sx),localStart=(windowStart-physicalLeft)*sx/transform.unit,localEnd=(windowStart+windowWidth-physicalLeft)*sx/transform.unit;
       const spans=r.window==='top'&&Math.abs(rotation%(2*PI))<.05&&transform.z<1.5?[[0,clamp(localStart-.12,0,w)],[clamp(localEnd+.12,0,w),w]]:[[0,w]];
       for(const [lo,hi] of spans){const len=hi-lo;if(len<.24)continue;
        if(variant==='upper'){const n=Math.max(1,Math.round(len/.72)),u=len/n;for(let i=0;i<n;i++){const a=lo+i*u;B(a+.015,0,u-.03,.37,1.48,.83,custom||'#c6ae94');frontRect(x+a+.045,1.53,u-.09,.73,z+.375,custom||'#d9c4a9');frontRect(x+a+u*.72,1.62,.035,.16,z+.38,'#80664e');}}
        else if(variant==='open'){for(const y of [1.52,2.05]){B(lo,0,len,.34,y,.065,wood);for(let a=lo+.16;a<hi-.12;a+=.30)C(a,.17,.08,.08,y+.065,.16,'#e6d8c2');}}
       }
       break;
      }
      case 'fridge':{
       B(.01,.02,w-.02,d-.04,.03,2.06,custom||'#b6b7b0');if(variant==='french')frontRect(x+w*.5-.018,.25,.036,1.75,z+d-.017,'#5d5c56');frontRect(x+.05,1.34,w-.1,.035,z+d-.018,'#74736c');frontRect(x+w-.18,.79,.035,.37,z+d-.012,'#77746d');frontRect(x+w-.18,1.49,.035,.39,z+d-.012,'#77746d');break;
      }
      case 'island':{
       if(variant==='bar'){for(const a of[.12,w-.22])for(const b of[.12,d-.22])B(a,b,.1,.1,.06,.82,wood);}else B(.05,.07,w-.10,d-.13,.06,.82,wood);
       B(-.012,-.008,w+.024,d+.03,.88,.13,'#e4d5c3');
       if(variant!=='bar')for(let i=.15;i<w-.1;i+=.32)line([x+i,.09,z+d-.03],[x+i,.86,z+d-.03],'rgba(88,63,47,.35)',.7);
       C(w*.73,d*.5,.13,.13,1.02,.21,'#a79179');break;
      }
      case 'stool':{
       for(const a of[.09,w-.13])for(const b of[.09,d-.13])B(a,b,.045,.045,.03,.59,'#806044');cush(.01,.01,w-.02,d-.02,.60,.12);if(variant==='back')cush(.05,.025,w-.10,.12,.72,.36);break;
      }
      case 'tub':{
       if(variant==='oval'){C(w*.5,d*.5,w*.46,d*.43,.035,.49,custom||'#e6e1d9');C(w*.5,d*.5,w*.50,d*.49,.52,.10,custom||'#f4eee5');C(w*.5,d*.5,w*.40,d*.36,.62,.008,'#969d9b');C(w*.5,d*.5,w*.35,d*.29,.628,.008,'#cbd9d7');}
       else{B(.05,.05,w-.10,d-.10,.035,.51,custom||'#e6e1d9');B(0,0,w,d,.545,.08,custom||'#f4eee5');F(.16,.16,w-.32,d-.32,.63,'#b7b7ae',.91);F(.23,.23,w-.46,d-.46,.638,'#d8dcd5',1.04);}
       C(w-.23,d-.11,.027,.027,.63,.23,'#a79782');break;
      }
      case 'vanity':{
       B(.02,.03,w-.04,d-.06,variant==='floating'?.36:.14,variant==='floating'?.45:.67,wood);B(0,0,w,d,.81,.095,'#e4d3bd');
       for(let i=.15;i<w-.1;i+=.38)frontRect(x+i,.35,.025,.30,z+d-.025,'#9f826b');
       for(const a of[...(variant==='single'?[w*.5]:[w*.27,w*.73])]){C(a,d*.51,.28,.23,.905,.12,'#f3eee6');F(a-.16,d*.51-.13,.32,.26,1.028,'#d1ccc3',.98);C(a,d*.22,.022,.022,.96,.19,'#a38b6b');}
       break;
      }
      case 'toilet':{
       const porcelain=custom||'#f1eee6', wallMount=variant==='wall',y=wallMount?.23:.025;
       // Tank and rounded bowl with a ceramic rim, recessed basin and seat.
       if(!wallMount){B(.10,.035,w-.20,.31,.05,.91,porcelain);B(.08,.02,w-.16,.35,.96,.055,porcelain);B(w*.46,.14,.10,.05,1.02,.024,'#ae9d80');}
       else {B(.10,.01,w-.20,.13,.025,.77,'#d9d0c2');B(.14,.14,w-.28,.14,.32,.34,porcelain);}
       if(!wallMount){C(w*.50,d*.63,w*.25,d*.22,y,.11,porcelain);C(w*.50,d*.63,w*.28,d*.24,y+.11,.12,porcelain);C(w*.50,d*.64,w*.36,d*.27,y+.23,.10,porcelain);}
       if(variant==='square'){
        B(.035,d*.31,w-.07,d*.64,y+.25,.25,porcelain);B(.09,d*.36,w-.18,d*.54,y+.50,.055,porcelain);F(.19,d*.43,w-.38,d*.37,y+.557,'#777f7a',.95);
       }else{
        C(w*.50,d*.64,w*.45,d*.30,y+.33,.18,porcelain);C(w*.50,d*.65,w*.48,d*.32,y+.50,.075,porcelain);C(w*.50,d*.66,w*.34,d*.23,y+.575,.009,'#767b75');C(w*.50,d*.66,w*.26,d*.15,y+.585,.009,'#a6b4b1');
       }
       if(state.colors[f.id]==='gold') {const p=P(x+w*.19,y+.45,z+d*.68),q=P(x+w*.26,y+.53,z+d*.87);ctx.save();ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.strokeStyle='#fff0b0b0';ctx.lineWidth=Math.max(1,scale*.038);ctx.stroke();ctx.restore();}
       break;
      }
      case 'sideboard':{
       const col=custom||'#9b7351',hh=f.h;
       feet();B(.015,.015,w-.03,d-.03,.12,.71,col,'wood');
       const columns=w>1.3?3:2,unit=w/columns;
       for(let i=0;i<columns;i++){const a=i*unit;frontRect(x+a+.035,.17,unit-.07,.60,z+d+.006,colorHex(col,1.18));frontRect(x+a+unit*.44,.53,.12,.026,z+d+.014,'#d8c29a');}
       B(-.015,-.02,w+.03,d+.04,.83,.065,'#e6d4ba');
       if(variant==='closed'){B(.025,.03,w-.05,d-.07,.895,hh-.94,col,'wood');for(let i=0;i<2;i++){frontRect(x+i*w/2+.045,.94,w/2-.09,hh-1.02,z+d-.03,colorHex(col,1.16));frontRect(x+(i? w/2+.10:w/2-.13),1.15,.025,.16,z+d-.022,'#d8c29a');}}
       else{
        // Glass-fronted display case with frame, visible crockery and shelves.
        B(.025,.025,w-.05,.055,.895,hh-.94,colorHex(col,.77),'wood');
        B(.015,.015,.06,d-.03,.895,hh-.94,col);B(w-.075,.015,.06,d-.03,.895,hh-.94,col);
        for(const y of [.905,1.21,1.51]){if(y>hh-.1)continue;B(.06,.06,w-.12,d-.13,y,.045,col);for(let i=0;i<columns;i++){const a=(i+.5)*unit;C(a,d*.45,.105,.085,y+.047,.11,i%2?'#e4d4ba':'#f0eadf');C(a,d*.45,.11,.09,y+.15,.018,'#e6d6bc');}}
        B(0,0,w,d,hh-.06,.06,col,'wood');
        if(localView()[1]>=0){for(let i=0;i<2;i++){const a=i*w/2;frontRect(x+a+.035,.93,w/2-.07,hh-1.02,z+d+.003,'rgba(191,211,206,.23)',1,false);frontRect(x+a+.025,.93,.035,hh-1.02,z+d+.008,col);frontRect(x+a+w/2-.060,.93,.035,hh-1.02,z+d+.008,col);frontRect(x+a+.03,hh-.10,w/2-.06,.035,z+d+.008,col);frontRect(x+a+.03,.93,w/2-.06,.035,z+d+.008,col);frontRect(x+a+(i?.08:w/2-.10),1.16,.035,.13,z+d+.014,'#e4cba5');}}
       }
       break;
      }
      case 'officechair':{
       const col=custom||'#67605a', seat=variant==='compact'?.43:.48;
       for(let i=0;i<5;i++){const a=i*2*PI/5,rx=w*.38,rz=d*.38;const ex=w/2+Math.cos(a)*rx,ez=d/2+Math.sin(a)*rz;line([x+w/2,.10,z+d/2],[x+ex,.10,z+ez],'#4b4843',Math.max(2,scale*.045));C(ex,ez,.054,.054,.025,.08,'#464341');}
       C(w/2,d/2,.056,.056,.10,seat-.11,'#77736f');cush(.08,.09,w-.16,d-.17,seat,.115,col);cush(.09,.045,w-.18,.15,seat+.10,.49,col);
       if(variant==='ergonomic'){for(const a of [.055,w-.105]){B(a,d*.38,.045,.042,seat+.08,.24,'#59534d');B(a-.012,d*.21,.07,d*.43,seat+.30,.055,'#4c4944');}}
       break;
      }
      case 'wardrobe':{
       feet();B(.02,.025,w-.04,d-.05,.12,f.h-.15,wood);
       if(variant==='open'){for(let y=.20;y<f.h-.18;y+=.46){frontRect(x+.10,y,w-.20,.38,z+d+.006,'#574536',.95);frontRect(x+.07,y+.38,w-.14,.073,z+d+.013,wood,1.1);for(let j=0;j<Math.max(1,Math.floor(w/.32));j++)B(.15+j*.28,.13,.15,.16,y+.085,.22,j%2?'#c6b198':'#8c9e87');}}
       else {const doors=w>1.35?3:2,unit=w/doors;
        for(let i=0;i<doors;i++){const a=i*unit;frontRect(x+a+.031,.18,unit-.062,f.h-.29,z+d+.006,custom||'#c9b298',1);frontRect(x+a+.047,.21,.018,f.h-.36,z+d+.011,'#b89b7b');frontRect(x+a+unit-.11,.91,.027,.31,z+d+.014,'#6b5643');}
        B(-.012,-.012,w+.024,d+.024,f.h-.055,.055,wood);
       }
       break;
      }
      case 'desk':{
       const top=.75,leg=.055;
       for(const a of[.075,w-.13])for(const b of[.075,d-.13])B(a,b,leg,leg,.025,top-.025,wood);
       B(.045,.045,w-.09,.045,.60,.15,wood);
       B(0,0,w,d,top,.055,custom||'#c9ab89','wood');
       if(variant==='vanity'){frontRect(x+w*.20,.81,w*.60,.57,z+.04,wood);frontRect(x+w*.23,.85,w*.54,.49,z+.048,'#c9d3d0',1);}
       else {const mw=Math.min(.60,w*.46),mx=(w-mw)/2;
        B(mx+.10,.11,mw-.20,.20,.805,.035,'#898982');B(w*.5-.028,.17,.056,.05,.84,.16,'#666865');
        B(mx,.15,mw,.043,.995,.355,'#3d4446');frontRect(x+mx+.025,1.015,mw-.05,.302,z+.196,'#60777a');frontRect(x+mx+.045,1.035,(mw-.09)*.55,.018,z+.2,'#acb8ad');
        B(mx+.015,d*.59,mw-.03,.13,.807,.018,'#c5c4bb');for(let row=0;row<3;row++)for(let j=0;j<11;j++)B(mx+.028+j*(mw-.054)/11,d*.60+row*.032,(mw-.054)/11*.75,.021,.827,.005,'#777970');
        B(Math.min(w-.12,mx+mw+.08),d*.64,.065,.10,.807,.025,'#737773');
        B(.07,.13,.30,d-.20,.08,.66,wood);for(let i=0;i<3;i++){frontRect(x+.08,.13+i*.20,.28,.17,z+d-.061,custom||'#bda382');frontRect(x+.16,.24+i*.20,.10,.024,z+d-.055,'#715744');}
       }
       break;
      }
      case 'dining':{
       if(variant==='round'){C(w*.5,d*.5,w*.17,d*.17,.02,.67,wood);C(w*.5,d*.5,w*.49,d*.49,.69,.11,custom||'#c9b298');}
       else {for(const a of[.1,w-.18])for(const b of[.1,d-.18])B(a,b,.08,.08,.03,.66,wood);B(0,0,w,d,.69,.11,custom||'#c9b298');}
       C(w*.50,d*.50,.105,.105,.81,.17,'#e6d4b7');break;
      }
      case 'diningchair':{
       for(const a of[.07,w-.12])for(const b of[.07,d-.12])B(a,b,.055,.055,.03,.43,wood);
       if(variant==='soft'){cush(.02,.02,w-.04,d-.04,.45,.12);cush(.04,.03,w-.08,.15,.57,.40);}
       else{B(.02,.02,w-.04,d-.04,.45,.09,wood);B(.04,.035,w-.08,.09,.54,.43,wood);}
       break;
      }
      case 'dryer':case 'washer':{
       B(0,0,w,d,.03,.93,custom||'#e3ded5');if(variant==='cabinet'){frontRect(x+.06,.12,w-.12,.77,z+d+.004,wood);frontRect(x+.12,.48,.035,.24,z+d+.01,'#7d5f43');}
       else if(localView()[1]>=0){
        const disk=(cx,cy,r,col,shade=1)=>poly(Array.from({length:48},(_,i)=>{const t=i*PI/24;return [x+cx+r*Math.cos(t),cy+r*Math.sin(t),z+d+.012];}),col,shade,null,false);
        frontRect(x+.035,.075,w-.07,.84,z+d+.006,'#eeeae3');
        disk(w*.5,.44,w*.35,'#b5b4ae');disk(w*.5,.44,w*.29,'#454d50');disk(w*.5,.44,w*.23,f.type==='dryer'?'#454044':'#718a93');
        if(f.type==='washer'){disk(w*.5,.44,w*.16,'#aab9bd');disk(w*.5,.42,w*.12,'#667d85');}else{for(let k=0;k<9;k++){const angle=k*2*PI/9;disk(w*.5+Math.cos(angle)*w*.15,.44+Math.sin(angle)*w*.15,.012,'#b7a9a0');}}
        frontRect(x+.045,.78,w-.09,.12,z+d+.02,'#d5d4ce');disk(w*.72,.84,.045,'#777b7c');
        frontRect(x+w*.13,.81,w*.27,.055,z+d+.023,'#3f494b');
        if(f.type==='washer')frontRect(x+.06,.70,w*.32,.035,z+d+.023,'#aaa9a2');
        else for(let i=0;i<4;i++)frontRect(x+.12,.11+i*.023,w-.24,.009,z+d+.023,'#8b8983');
       }
       break;
      }
      case 'hamper':{
       if(variant==='basket'){C(w*.5,d*.5,w*.48,d*.48,.03,.67,custom||'#a78a64');C(w*.5,d*.5,w*.49,d*.49,.70,.07,custom||'#c4a77e');}
       else {B(.025,.025,w-.05,d-.05,.03,.61,custom||'#d3c2ac');B(0,0,w,d,.65,.08,wood);}
       break;
      }
      case 'towel':{
       if(variant==='rack'){B(.08,.06,.035,.035,.03,1.48,wood);B(w-.115,.06,.035,.035,.03,1.48,wood);for(const y of[.50,.83,1.20])B(.08,.06,w-.16,.045,y,.035,wood);frontRect(x+.25,.50,w-.40,.63,z+.10,upholstery,1);}
       else {B(.04,0,w-.08,d,.92,.09,wood);B(.07,.035,w-.14,d-.07,1.01,.13,upholstery,objTexture);}
       break;
      }
      case 'fireplace':{
       const h=variant==='minimal'?.75:1.03;
       B(0,0,w,d,.02,h,custom||'#b2a393','stone');frontRect(x+.13,.20,w-.26,h-.30,z+d+.012,'#302824',.96);
       frontRect(x+.22,.27,w-.44,.08,z+d+.021,'#695247');
       for(let i=0;i<6;i++){const a=x+.25+i*(w-.51)/6;frontRect(a,.31,.08,.14+(i%3)*.065,z+d+.024,i%2?'#dc9a45':'#ba6c32',1.28,false);}
       B(-.035,-.025,w+.07,d+.05,h+.015,.07,custom||'#ddccba');glow(x+w/2,.40,z+d,.63,.36);break;
      }
      case 'curtains':{
       B(-.02,.05,w+.04,.045,2.38,.05,'#947d63');
       const col=custom||(variant==='sheer'?'#e9e3d8':upholstery),folds=14,fw=w/folds;
       for(let i=0;i<folds;i++){if(i>=4&&i<10&&variant!=='sheer')continue;const x0=i*fw;B(x0,.035+Math.sin(i*2)*.035,fw+.005,.10,.095,2.25,col,state.objectTextures[f.id]!=='auto'?objTexture:variant==='velvet'?'velvet':'linen');}break;
      }
      case 'painting':{
       B(0,.025,w,.06,1.38,.72,custom||'#896d53');frontRect(x+.045,1.425,w-.09,.63,z+.092,variant==='landscape'?'#c4c4b1':'#e5d8c7');
       if(variant==='landscape'){frontRect(x+.07,1.43,w-.14,.24,z+.10,'#7f8b72');frontRect(x+w*.48,1.66,w*.38,.15,z+.105,'#b8ab88');}
       else {frontRect(x+w*.17,1.55,w*.26,.34,z+.10,'#b58e79');frontRect(x+w*.49,1.70,w*.29,.17,z+.105,'#858f83');}break;
      }
      case 'pendant':{
       const cy=2.50,col=custom||'#d3b78d';C(w/2,d/2,.13,.13,2.56,.065,'#9c8669');
       if(variant==='triple'){for(const a of[.18,w*.5,w-.18]){C(a,d/2,.014,.014,2.04,.48,'#6f5943');C(a,d/2,.15,.15,1.91,.18,col);glow(x+a,1.95,z+d/2,.65,.37);}}
       else{C(w/2,d/2,.02,.02,2.15,.36,'#77634e');if(variant==='ring'){for(let i=0;i<16;i++){const a=i*PI/8;C(w/2+Math.cos(a)*w*.35,d/2+Math.sin(a)*d*.30,.08,.08,2.13,.055,col);}}else{C(w/2,d/2,w*.34,d*.38,1.95,.15,col);C(w/2,d/2,w*.26,d*.27,2.10,.10,col);}glow(x+w/2,1.99,z+d/2,.8,.42);}break;
      }
      case 'sidetable':{
       if(variant==='square'){for(const a of[.07,w-.12])for(const b of[.07,d-.12])B(a,b,.055,.055,.03,.51,wood);B(0,0,w,d,.55,.075,wood,'wood');}
       else{C(w/2,d/2,w*.20,d*.20,.02,.52,wood);C(w/2,d/2,w*.49,d*.49,.55,.07,wood);}
       C(w/2,d/2,.065,.065,.63,.17,'#e5d8c3');break;
      }
      case 'mirror':{
       const frame=custom||'#a99276',h=variant==='round'?.8:kind==='bath'?.85:kind==='entry'?1.02:1.40,y=variant==='round'?1.25:kind==='bath'?1.15:kind==='entry'?1.00:.45;
       if(variant==='round'){const pts=Array.from({length:32},(_,i)=>[x+w/2+Math.cos(i*PI/16)*w*.49,y+h/2+Math.sin(i*PI/16)*h*.49,z+.11]);poly(pts,frame);poly(pts.map(v=>[x+w/2+(v[0]-x-w/2)*.88,y+h/2+(v[1]-y-h/2)*.88,z+.12]),'#c4d1d0',1.1);}
       else{B(0,.025,w,.06,y,h,frame);frontRect(x+.045,y+.04,w-.09,h-.08,z+.092,'#c7d5d5',1.02);if(variant==='arch'){const pts=Array.from({length:17},(_,i)=>[x+w/2+Math.cos(i*PI/16)*w*.5,y+h+Math.sin(i*PI/16)*w*.45,z+.095]);poly(pts,frame);poly(pts.map(v=>[x+w/2+(v[0]-x-w/2)*.85,y+h+(v[1]-y-h)*.85,z+.105]),'#c7d5d5',1.02);}}break;
      }
      case 'appliance':{
       // Freestanding serving appliances on a compact stand.
       B(0,0,w,d,.04,.64,wood,'wood');B(0,0,w,d,.68,.055,'#d9c7b4');
       B(.035,.045,w-.07,d-.09,.735,.30,custom||'#5f6565');
       if(variant==='microwave'){frontRect(x+.065,.78,w*.66,.19,z+d-.04,'#273033');frontRect(x+w*.79,.81,w*.11,.14,z+d-.035,'#a7aba6');}
       else{frontRect(x+.08,.81,w-.16,.13,z+d-.04,'#3c4140');C(w*.5,d*.6,.085,.085,1.04,.13,'#e9e2d4');}break;
      }
      case 'shelving':{
       const col=custom||(variant==='metal'?'#4c4b46':wood);for(const a of[.03,w-.065])for(const b of[.03,d-.065])B(a,b,.035,.035,.025,f.h-.04,col);
       for(let y=.15;y<f.h-.2;y+=.48){B(.025,.025,w-.05,d-.05,y,.065,col,'wood');for(let j=0;j<Math.floor(w/.28);j++)B(.1+j*.25,.085,.125,.16,y+.065,.23,j%2?'#d9c7a9':'#89967f');}break;
      }
      case 'radiator':{
       const col=custom||'#b8b5ae';
       if(variant==='panel'){B(.07,.035,w-.14,.13,.32,1.28,col);for(let a=.13;a<w-.12;a+=.09)frontRect(x+a,.37,.018,1.17,z+.168,'#827c72');}
       else{B(.06,.035,.045,.06,.2,1.44,col);B(w-.105,.035,.045,.06,.2,1.44,col);for(let y=.30;y<1.61;y+=.15)B(.07,.035,w-.14,.065,y,.041,col);}break;
      }
      case 'bidet':{
       const col=custom||'#eeeae3';C(w*.5,d*.5,w*.25,d*.24,.03,.29,col);
       if(variant==='square'){B(.05,.10,w-.10,d-.20,.32,.19,col);F(.15,.22,w-.30,d-.44,.52,'#aebbb9');}
       else {C(w*.5,d*.50,w*.46,d*.43,.30,.22,col);C(w*.5,d*.5,w*.34,d*.30,.52,.008,'#acb9b7');}
       C(w*.5,d*.16,.025,.025,.53,.13,'#a38a6a');break;
      }
      case 'floorvase':{
       const col=custom||'#c9b8a0',rx=w*.48,rz=d*.48;
       for(let y=0;y<f.h*.72;y+=.07){const t=y/(f.h*.72),k=.56+.43*Math.sin(t*PI);C(w/2,d/2,rx*k,rz*k,y,.074,col);}
       C(w/2,d/2,rx*.58,rz*.58,f.h*.72,.08,col);C(w/2,d/2,rx*.43,rz*.43,f.h*.80,.008,'#514339');
       for(let j=0;j<7;j++){const a=j*2.4,px=w/2+Math.cos(a)*.23,pz=d/2+Math.sin(a)*.19,y=f.h+.10+(j%3)*.10;line([x+w/2,f.h*.80,z+d/2],[x+px,y,z+pz],'#88705b',.8);poly([[x+px-.05,y-.05,z+pz],[x+px,y+.06,z+pz],[x+px+.06,y-.02,z+pz]],'#b8a28a',1,null,false);}break;
      }
      case 'screen':{
       const col=custom||wood;for(let j=0;j<3;j++){const ww=w/3;B(j*ww,.04,.045,d-.09,.03,f.h-.06,col);B(j*ww+.04,.12,ww-.05,.07,.15,f.h-.28,variant==='fabric'?upholstery:col,variant==='fabric'?objTexture:'wood');if(variant==='wood')for(let k=0;k<5;k++)B(j*ww+.047+k*(ww-.06)/5,.07,.027,.08,.16,f.h-.34,'#79604b','wood');}B(w-.045,.04,.045,d-.09,.03,f.h-.06,col);break;
      }
      case 'cushions':{
       if(variant==='round')C(w/2,d/2,w*.47,d*.47,.02,.20,upholstery);else cush(.02,.02,w-.04,d-.04,.02,.21);break;
      }
      case 'sconce':{
       B(.09,.03,.10,.07,1.46,.25,custom||'#ab8b5e');
       if(variant==='tube')C(w/2,d*.70,.075,.075,1.54,.33,'#e6d5b4');else C(w/2,d*.70,.095,.095,1.66,.18,'#f0dfbf');
       glow(x+w/2,1.72,z+d*.70,.62,.49);break;
      }
      case 'basket':{
       const col=custom||'#b6a17e';B(.03,.03,w-.06,d-.06,.025,.49,col,variant==='fabric'?'linen':'basket');B(0,0,w,d,.51,.06,col,'basket');F(.07,.07,w-.14,d-.14,.577,'#7b6552',.9,'basket');cush(.13,.10,w*.61,d*.39,.58,.13,'#dfd1b7');break;
      }
      case 'shower':{
       B(0,0,w,d,.01,.14,custom||'#d6c8b5');const glass='rgba(198,224,219,.26)';if(variant!=='open')poly([[x,.15,z+d],[x+w,.15,z+d],[x+w,2.05,z+d],[x,2.05,z+d]],glass,1,null,true);poly([[x+w,.15,z],[x+w,.15,z+d],[x+w,2.05,z+d],[x+w,2.05,z]],glass,1,null,true);
       if(variant!=='open')for(const a of[0,w])B(a-.012,d-.015,.024,.024,.15,1.9,custom||'#9b8f7d');B(w-.015,.01,.025,.025,.15,1.9,custom||'#9b8f7d');B(.12,.02,.025,.025,.63,1.05,custom||'#a69880');C(.12,.27,.10,.10,1.73,.025,custom||'#c8b9a7');break;
      }
     }
     if(f.type==='sofa'&&variant==='corner')d=f.d;
     const pts=[];for(const xx of[x,x+w])for(const zz of[z,z+d])for(const yy of[0,f.h])pts.push(P(xx,yy,zz));const b=bounds(pts);
     if(!overview&&f.move)scene.hits.push({id:f.id,name:f.name,room:id,b,pos:[x,z],w,d});
     if(!overview&&selected===f.id&&f.move){
       ctx.save();ctx.setLineDash([5,4]);ctx.lineWidth=2;ctx.strokeStyle='#ad7444';path(ctx,[P(x-.055,.035,z-.055),P(x+w+.055,.035,z-.055),P(x+w+.055,.035,z+d+.055),P(x-.055,.035,z+d+.055)]);ctx.stroke();ctx.restore();
     }
     transform=null;
   }
   const floorPts=[P(0,.01,0),P(RW,.01,0),P(RW,.01,RD),P(0,.01,RD)];
   const marker=P(RW*.55,.12,RD*.79);scene.rooms.push({id,pts:floorPts,marker,b:bounds([...floorPts,P(0,wh,0),P(RW,wh,0),P(0,wh,RD)])});
  }
  const roomOrder=rooms.slice().sort((a,b)=>depth(...(overview?ROOMS[a].origin:[0,0]))-depth(...(overview?ROOMS[b].origin:[0,0])));
  roomOrder.forEach(renderRoom);return scene;
}
/* Orthographic plan uses the same room positions, dimensions and furnishing states as the 3D overview. */
function renderPlan(ctx,width,height,states,selected,locked=null){
 const pad=31,maxX=Math.max(10,...Object.values(ROOMS).map(r=>r.origin[0]+roomSize(r)[0])),maxZ=Math.max(8,...Object.values(ROOMS).map(r=>r.origin[1]+roomSize(r)[1]));
 const widthM=Math.min(24,Math.max(11,maxX+1.5)),heightM=Math.min(18,Math.max(9,maxZ+1.25));
 const scale=locked?.scale??Math.max(1,Math.min((width-pad*2)/widthM,(height-pad*2)/heightM)),ox=locked?.ox??(width-widthM*scale)/2,oy=locked?.oy??(height-heightM*scale)/2+4;
 const xy=(x,z)=>[ox+x*scale,oy+z*scale],rooms=[],openings=[];
 ctx.clearRect(0,0,width,height);ctx.fillStyle='#f3ede3';ctx.fillRect(0,0,width,height);
 ctx.strokeStyle='#b8a79329';ctx.lineWidth=.7;
 for(let x=0;x<=widthM;x+=.5){const a=xy(x,0),b=xy(x,heightM);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();}
 for(let z=0;z<=heightM;z+=.5){const a=xy(0,z),b=xy(widthM,z);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();}
 const stroke=(a,b,color='#97806a',thick=1)=>{ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke();};
 for(const [id,r] of Object.entries(ROOMS)){
  const [w,d]=roomSize(r),st=states[id],origin=r.origin,[x,z]=xy(...origin),ww=w*scale,dd=d*scale;
  const active=id===selected,base=FLOOR[st.floor]||'#dbcab5';ctx.fillStyle=color(base,1.12,[10,8,5]);ctx.fillRect(x,z,ww,dd);
  if(st.rug&&r.rug){const [rx,rz,rw,rd]=rugGeometry(r,st);ctx.fillStyle=st.rugColor||'#f2e4ce88';ctx.fillRect(x+rx/RW*ww,z+rz/RD*dd,rw/RW*ww,rd/RD*dd);}
  ctx.save();ctx.beginPath();ctx.rect(x,z,ww,dd);ctx.clip();
  for(const o of r.objects){if(!objectIsVisible(st,o.id)||['pendant','sconce','painting','curtains','tv'].includes(o.type))continue;const f=objectShape(o,st.variants[o.id]),p=st.positions[o.id]||o.a,cx=x+(p[0]+f.w/2)/RW*ww,cz=z+(p[1]+f.d/2)/RD*dd;
   ctx.save();ctx.translate(cx,cz);ctx.rotate((st.angles[o.id]||0)*PI/180);const unit=furnitureUnit(st,f),bw=f.w*unit*scale,bd=f.d*unit*scale;
   ctx.fillStyle=chosenColor(st,o.id)||(['bed','sofa','chair','bench','cushions'].includes(o.type)?'#e8ded0':'#a68a6d');ctx.strokeStyle='#735e4c';ctx.lineWidth=.7;
   if(['plant','basket','floorvase','cushions'].includes(o.type)){ctx.beginPath();ctx.ellipse(0,0,bw*.48,bd*.48,0,0,PI*2);ctx.fill();ctx.stroke();}
   else {ctx.fillRect(-bw/2,-bd/2,bw,bd);ctx.strokeRect(-bw/2,-bd/2,bw,bd);if(o.type==='bed'){ctx.fillStyle='#f8f2e8';ctx.fillRect(-bw*.43,-bd*.44,bw*.40,bd*.19);ctx.fillRect(bw*.03,-bd*.44,bw*.40,bd*.19);stroke([-bw*.47,-bd*.15],[bw*.47,-bd*.15],'#977c62');}if(o.type==='sofa')stroke([-bw*.46,-bd*.28],[bw*.46,-bd*.28],'#977c62');}
   ctx.restore();
  }
  ctx.restore();
  ctx.strokeStyle=active?'#9a5c30':'#59483c';ctx.lineWidth=active?3:2.3;ctx.strokeRect(x,z,ww,dd);
  // Opening symbols are deliberately shown in this editable concept in the selected wall.
  const opening=(side,window)=>{
   if(!side||side==='none')return;
   const length=Math.min((window?1.6:.90)*scale,(side==='top'||side==='bottom'?ww:dd)*(window?.58:.42));
   let p,q,horizontal=side==='top'||side==='bottom';
   if(horizontal){const yy=z+(side==='bottom'?dd:0),xx=x+clamp(ww*(window?(r.windowAt??.5):(r.doorAt??.5))-length/2,0,ww-length);p=[xx,yy];q=[xx+length,yy];}
   else{const xx=x+(side==='right'?ww:0),yy=z+clamp(dd*(window?(r.windowAt??.5):(r.doorAt??.5))-length/2,0,dd-length);p=[xx,yy];q=[xx,yy+length];}
   const inset=5;const shift=side==='top'?[0,inset]:side==='bottom'?[0,-inset]:side==='left'?[inset,0]:[-inset,0];p=[p[0]+shift[0],p[1]+shift[1]];q=[q[0]+shift[0],q[1]+shift[1]];openings.push({id,key:window?'windowAt':'doorAt',side,p,q});
   stroke(p,q,'#f3ede3',active?4.5:3.8);
   if(window){stroke(p,q,'#658a94',3);}else{
   const dir=side==='bottom'?-1:side==='top'?1:side==='right'?-1:1;
   const end=horizontal?[p[0],p[1]+length*dir]:[p[0]+length*dir,p[1]];
   stroke(p,end,'#755b45',1.15);ctx.setLineDash([2,2]);stroke(end,q,'#8e775e',.8);ctx.setLineDash([]);}
   if(active){ctx.beginPath();ctx.arc((p[0]+q[0])/2,(p[1]+q[1])/2,3.3,0,PI*2);ctx.fillStyle=window?'#658a94':'#b26d3d';ctx.fill();}
  };
  opening(r.window||'none',true);opening(r.door||'bottom',false);
  // Keep labels legible on top of furniture, without covering the whole room.
  const font=Math.max(10,Math.min(15,ww*.11));ctx.font='700 '+font+'px Arial,sans-serif';const text=r.name,measure=Math.min(ww-6,ctx.measureText(text).width+12);ctx.fillStyle=active?'#432a1fe8':'#f6f1e5e8';ctx.fillRect(x+ww/2-measure/2,z+dd*.5-13,measure,28);ctx.fillStyle=active?'#fff1dc':'#493b2f';ctx.textAlign='center';ctx.fillText(text,x+ww/2,z+dd*.5-1,Math.max(8,ww-10));ctx.font='10px Arial';ctx.fillText((w*d).toFixed(1).replace('.',',')+' м²',x+ww/2,z+dd*.5+10);ctx.textAlign='start';
  if(active){ctx.font='11px Arial';ctx.textAlign='center';ctx.fillStyle='#71513b';ctx.fillText(w.toFixed(2).replace('.',',')+' м',x+ww/2,z-6);ctx.save();ctx.translate(x-8,z+dd/2);ctx.rotate(-PI/2);ctx.fillText(d.toFixed(2).replace('.',',')+' м',0,0);ctx.restore();ctx.textAlign='start';}
  rooms.push({id,b:{x0:x,y0:z,x1:x+ww,y1:z+dd},pts:[[x,z],[x+ww,z],[x+ww,z+dd],[x,z+dd]]});
 }
 ctx.font='11px Arial';ctx.fillStyle='#746455';ctx.fillText('1 м',Math.max(6,width-scale-18),height-14);stroke([width-scale-18,height-27],[width-18,height-27],'#746455',1.5);
 return {rooms,openings,scale,ox,oy};
}
function colorHex(hex,factor){
 return '#'+rgb(hex).map(c=>clamp(Math.round(c*factor),0,255).toString(16).padStart(2,'0')).join('');
}
function defaultAngle(r,o){return o.id==='console'&&r.kind==='living'?180:o.type==='toilet'?-90:0;}
const LAYOUT_PRESETS={
 living:{
  a:['ТВ-гостиная','Зона отдыха с диваном, креслом и телевизором','sofa chair coffee console tv plant lamp curtains picture vase',{},{}],
  b:['Для общения','Группа мягкой мебели вокруг журнального стола, без ТВ','sofa chair pouf coffee side lamp pendant curtains plant sideboard',{'sofa':'straight','chair':'lounge','pouf':'ottoman','coffee':'round'},{sofa:[.45,.5,0],chair:[4.35,2.7,180],pouf:[.55,3.15,0],coffee:[2.25,2.24,0]}],
  c:['Угловой диван','Объёмный диван, настенный экран и подвесная тумба','sofa console tv coffee lamp plant pendant',{'sofa':'corner','console':'floating','tv':'large','coffee':'oval'},{sofa:[.3,.35,0],console:[2.55,4.2,180],coffee:[2.35,2.8,0]}],
  d:['Работа и отдых','Компактный диван, рабочее место и система хранения','sofa desk shelf coffee lamp side2 picture sconce sideboard',{'sofa':'compact','shelf':'open','coffee':'round'},{sofa:[.35,.6,0],desk:[4.2,3.8,180],shelf:[4.45,.2,0],coffee:[1.55,2.2,0]}]},
 bedroom:{
  a:['Симметрия','Двуспальная кровать и две прикроватные тумбы','bed night night2 bench dresser plant curtains picture basket',{},{}],
  b:['Бутик-отель','Низкая кровать, кресло, торшер и мягкий свет','bed night chair lamp mirror pendant curtains side',{'bed':'platform','chair':'lounge','mirror':'arch'},{bed:[2.15,.3,0],chair:[.3,2.65,25],lamp:[.32,3.9,0]}],
  c:['С рабочей зоной','Компактная спальня с отдельным столом и стеллажом','bed night desk shelf chair sconce curtains',{'bed':'single','desk':'plain','shelf':'open'},{bed:[.5,.6,0],desk:[3.95,.3,0],chair:[4.1,1.75,180],shelf:[4.8,3.5,0]}],
  d:['С гардеробом','Кровать, вместительный шкаф, комод и зеркало','bed night wardrobe dresser mirror bench curtains',{'wardrobe':'doors','bed':'double','dresser':'closed'},{bed:[2.18,.32,0],wardrobe:[.15,1.42,90],dresser:[3.9,4.05,180]}]},
 kitchen:{
  a:['С островом','Рабочая линия, отдельно стоящий остров и барные стулья','cabinets fridge island stool stool2 plant pendant',{},{}],
  b:['С обеденной зоной','Общий стол на каждый день вместо кухонного острова','cabinets fridge table chair chair2 pendant plant',{'table':'round','chair':'soft','chair2':'soft'},{table:[2.02,2.1,0],chair:[1.0,2.6,90],chair2:[3.95,2.65,270]}],
  c:['Барная кухня','Барная стойка, открытые полки и высокие стулья','cabinets fridge island stool stool2 stool3 shelves pendant',{'cabinets':'open','island':'bar','stool':'back','stool2':'back','stool3':'back'},{island:[1.3,2.15,90],stool:[3.3,1.9,270],stool2:[3.3,2.85,270],stool3:[3.3,3.8,270]}],
  d:['Лаконичная','Линейная рабочая зона с буфетом и свободным центром','cabinets fridge shelf cabinet coffee microwave plant sconce',{'cabinets':'minimal','fridge':'french','shelf':'doors','cabinet':'closed'},{shelf:[.15,2.5,90],cabinet:[2.25,4.0,180]}]},
 bath:{
  a:['С ванной и душем','Ванна, раковина, душевая и унитаз','tub vanity shower toilet plant towel mirror',{},{}],
  b:['Душевая','Просторная душевая, стиральная машина и хранение','shower vanity toilet washer dryer cabinet radiator mirror towel',{'shower':'glass','vanity':'floating','toilet':'wall'},{shower:[.2,.4,0],vanity:[3.8,.3,0],toilet:[.16,3.67,270],washer:[4.7,3.55,180],cabinet:[2.5,.18,0],mirror:[4.05,.12,0],towel:[2.05,.15,0]}],
  c:['Домашний спа','Отдельно стоящая ванна, двойная раковина и мягкий декор','tub vanity toilet mirror towel plant vase sconce',{'tub':'oval','vanity':'double','toilet':'wall'},{tub:[.4,1.55,0],vanity:[3.5,.3,0],toilet:[.16,3.67,270],plant:[5.1,4.1,0],mirror:[4.05,.12,0],towel:[1.45,.15,0]}],
  d:['Гостевой санузел','Подвесная раковина, унитаз и место для хранения','vanity toilet cabinet mirror radiator sconce',{'vanity':'single','toilet':'square'},{vanity:[.4,.45,0],toilet:[.3,3.4,270],cabinet:[4.75,.4,0],mirror:[.72,.15,0]}]},
 entry:{
  a:['Для семьи','Скамья, хранение, зеркало и место для сумок','console wardrobe basket bench mirror',{'wardrobe':'doors','console':'closed'},{}],
  b:['Вместительное хранение','Шкаф для сезонной одежды, обувница, скамья и полки для сумок','wardrobe shelf console basket bench mirror sconce',{'wardrobe':'doors','shelf':'open','console':'closed'},{wardrobe:[4.6,.25,0],shelf:[3.5,.25,0],console:[1.8,.25,0],bench:[.6,.25,0],basket:[5.0,3.5,0]}],
  c:['Минимализм','Открытая прихожая с компактной скамьёй и зеркалом','wardrobe bench mirror plant sconce',{'wardrobe':'doors','bench':'wood','mirror':'round'},{wardrobe:[4.65,.25,0],bench:[2.4,.18,0],mirror:[2.65,.12,0],plant:[5.05,3.7,0]}],
  d:['Уютная прихожая','Шкаф для одежды, обувница, зеркало и место для аксессуаров','wardrobe console mirror vase plant basket sconce',{'wardrobe':'doors','console':'closed','mirror':'arch'},{wardrobe:[4.6,.25,0],console:[2.0,.2,0],mirror:[2.7,.15,0],vase:[4.5,3.5,0],plant:[.4,.3,0]}]},
 office:{
  a:['Кабинет','Рабочий стол, кресло и открытый стеллаж','desk chair shelf lamp picture curtains',{}, {desk:[2.1,.25,0],chair:[2.3,1.55,180],shelf:[4.65,.18,0],lamp:[.3,.25,0]}],
  b:['Работа и чтение','Рабочее место, глубокое кресло и мягкий локальный свет','desk chair shelf lamp side plant picture lounge',{'chair':'ergonomic','lounge':'lounge'},{desk:[3.5,.35,0],chair:[3.65,1.55,180],lounge:[.45,2.7,-30],side:[1.75,2.75,0],lamp:[.4,3.95,0]}],
  c:['Минимальный офис','Компактный стол и удобное кресло, без лишних предметов','desk chair sconce plant',{'chair':'compact'},{desk:[1.8,.3,0],chair:[2.1,1.5,180],plant:[4.9,3.3,0]}],
  d:['Творческая студия','Стол в центре, открытые полки, декоративный свет','desk chair shelf side basket vase picture',{'shelf':'open'},{desk:[2.0,1.9,0],chair:[2.2,3.0,180],shelf:[4.55,.3,0],side:[.45,1.2,0]}]},
 dining:{
  a:['Семейная','Прямоугольный стол и мягкое подвесное освещение','table chair chair2 pendant plant',{'table':'rect'},{}],
  b:['Круглый стол','Круглый стол для общения, мягкие стулья и буфет','table chair chair2 pendant cabinet',{'table':'round','chair':'soft','chair2':'soft'},{table:[2.0,1.9,0],chair:[.8,2.1,90],chair2:[4.1,2.1,270],cabinet:[.3,.3,0]}],
  c:['Для гостей','Столовая с местом для сервировки и хранения','table chair chair2 pendant shelf cabinet vase',{'table':'rect','shelf':'open'},{table:[2.1,2.1,90],chair:[1.1,2.4,90],chair2:[3.8,2.4,270],shelf:[.25,.25,0]}],
  d:['Компактная','Минимум мебели и свободный центр помещения','table chair chair2 sconce plant',{'table':'round'},{table:[.65,.6,0],chair:[.65,2.5,0],chair2:[2.6,.9,270]}]
 }
};

// Composition defaults: align furniture to its functional focal point, not camera.
const COMPOSITIONS={
 living:{a:{sofa:[1.25,.45,0],chair:[4.45,2.15,90],coffee:[2.05,2.15,0],console:[1.65,4.30,180],tv:[1.95,4.52,180],plant:[5.18,.35,0],lamp:[.35,.35,0],picture:[4.3,.13,0],vase:[5.25,4.15,0]},b:{chair:[4.55,2.15,90],pouf:[.45,2.9,0],coffee:[2.6,2.35,0]},c:{console:[1.65,4.3,180],tv:[1.95,4.52,180]},d:{desk:[4.25,3.75,180],shelf:[4.65,.25,0]}},
 bedroom:{a:{bed:[2.03,.30,0],night:[1.42,.40,0],night2:[4.42,.40,0],bench:[2.30,3.35,0],dresser:[.25,3.6,-90],plant:[5.15,3.8,0]},b:{chair:[.45,2.6,-45],side:[1.45,3.65,0]},c:{desk:[3.95,.3,0],chair:[4.1,1.75,180]},d:{wardrobe:[.15,1.42,-90],dresser:[3.9,4.05,180]}},
 kitchen:{a:{island:[1.85,2.05,0],stool:[2.1,3.55,180],stool2:[3.35,3.55,180]},b:{table:[2.4,2.45,0],chair:[1.45,2.7,-90],chair2:[3.95,2.7,90]},c:{island:[1.3,2.15,90],stool:[3.3,1.65,90],stool2:[3.3,2.75,90],stool3:[3.3,3.85,90],shelves:[.12,2.5,-90]},d:{shelf:[.15,2.5,-90],cabinet:[2.25,4.0,180]}},
 bath:{a:{tub:[.25,.65,0],vanity:[3.55,.35,0],mirror:[4.18,.18,0],shower:[4.1,2.8,0],toilet:[.25,3.4,-90],plant:[.3,2.15,0],towel:[.18,2.5,-90]},b:{washer:[4.45,3.65,180],dryer:[3.2,3.65,180],cabinet:[2.5,.18,0],toilet:[.16,3.67,-90]},c:{toilet:[.16,3.67,-90]},d:{toilet:[.3,3.4,-90]}},
 entry:{a:{console:[2.4,.5,0],wardrobe:[4.45,.4,0],basket:[5.0,3.6,0],bench:[.85,.45,0],mirror:[2.9,.12,0]},b:{wardrobe:[4.65,.35,0],shelf:[3.5,.35,0]},c:{bench:[2.4,.45,0],wardrobe:[4.65,.35,0]},d:{console:[2,.5,0],wardrobe:[4.65,.35,0]}},
 office:{a:{desk:[2.1,.25,0],chair:[2.3,1.55,180],shelf:[4.65,.18,0]},b:{desk:[3.5,.35,0],chair:[3.65,1.55,180],side:[.5,2.75,0]},c:{desk:[1.8,.3,0],chair:[2.1,1.5,180]},d:{desk:[2,1.9,0],chair:[2.2,3,180]}},
 dining:{a:{table:[2.05,2,0],chair:[1.1,2.3,-90],chair2:[4.25,2.3,90]},b:{chair:[.8,2.1,-90],chair2:[4.1,2.1,90]},c:{chair:[1.1,2.4,-90],chair2:[3.8,2.4,90]},d:{chair:[.65,2.5,180],chair2:[2.6,.9,90]}}
};
function orientSeats(room,st){
 const r=ROOMS[room];
 for(const o of r.objects){
  if(!objectIsVisible(st,o.id)||!['chair','officechair','diningchair','stool'].includes(o.type)||st.variants[o.id]==='ottoman')continue;
  const targetId=o.type==='stool'?(r.kind==='kitchen'?'island':null):o.type==='diningchair'?'table':r.kind==='office'||r.kind==='bedroom'?'desk':r.kind==='living'?'coffee':null;
  const t=targetId&&getObject(room,targetId);if(!t||!objectIsVisible(st,t.id))continue;
  const a=footprint(st,o),b=footprint(st,t),old=st.angles[o.id];
  const dx=b.physical.cx-a.physical.cx,dz=b.physical.cz-a.physical.cz;
  if(o.type==='stool'||o.type==='diningchair'||o.type==='officechair'||r.kind==='bedroom'){
   st.angles[o.id]=Math.abs(dx)>Math.abs(dz)?(dx>0?-90:90):(dz>0?0:180);
  }else st.angles[o.id]=Math.round(Math.atan2(-dx,dz)*180/PI/15)*15;
  if(!canPlace(room,st,o)){
   const p=[...st.positions[o.id]];
   if(!findSpace(room,st,o)){st.positions[o.id]=p;st.angles[o.id]=old;}
  }
 }
}

function applyLayout(states,room,layout){
 const r=ROOMS[room],st=states[room];st.roomScale=[roomSize(r)[0]/RW,roomSize(r)[1]/RD];st.roomKind=r.kind;st.layout=layout;
 if(layout==='empty'){for(const o of r.objects)st.visible[o.id]=false;st.rug=false;return;}
 const preset=(LAYOUT_PRESETS[r.kind]||LAYOUT_PRESETS.living)[layout];if(!preset)return;
 const ids=preset[2].split(' '),variants=preset[3],position={...preset[4],...(COMPOSITIONS[r.kind]?.[layout]||{})};
 for(const o of r.objects){
   st.visible[o.id]=ids.includes(o.id);st.variants[o.id]=variants[o.id]||defaultVariant(o);st.angles[o.id]=position[o.id]?.[2]??defaultAngle(r,o);
   st.positions[o.id]=position[o.id]?position[o.id].slice(0,2):[...o.a];
   if(o.type==='tv'&&st.visible.console&&!variants[o.id]){st.variants[o.id]='stand';}
 }
 st.rug=!!r.rug;normalizeLayout(room,st);alignStorage(room,st);orientSeats(room,st);alignMounted(room,st);
}
function alignStorage(room,st){
 const r=ROOMS[room];
 const priority=['kitchen','fridge','wardrobe','sideboard','dresser','console','vanity','desk','washer','dryer','shelving'];
 const candidates=r.objects.filter(o=>objectIsVisible(st,o.id)&&priority.includes(o.type)).sort((a,b)=>priority.indexOf(a.type)-priority.indexOf(b.type));
 for(const o of candidates){
  const f=objectShape(o,st.variants[o.id]),orig=footprint(st,o),old=[...st.positions[o.id]],oldAngle=st.angles[o.id];
  if(o.type==='desk'&&st.layout==='d'&&r.kind==='office')continue;
  let best=null;
  const wallAngle={top:0,right:90,bottom:180,left:-90};
  for(const side of ['top','left','bottom','right']){
   if(['kitchen','fridge'].includes(o.type)&&side!=='top')continue;
   st.angles[o.id]=wallAngle[side];
   const b=footprint(st,o),horizontal=side==='top'||side==='bottom',main=horizontal?orig.cx:orig.cz,span=horizontal?RW:RD,half=horizontal?b.rx:b.rz;
   const along=[clamp(main,half+.085,span-half-.085)];for(let a=half+.085;a<=span-half-.085;a+=.13)along.push(a);
   for(const val of along){
    const cx=horizontal?val:(side==='left'?b.rx+.08:RW-b.rx-.08),cz=horizontal?(side==='top'?b.rz+.08:RD-b.rz-.08):val;
    const pos=[cx-f.w/2,cz-f.d/2];
    if(!canPlace(room,st,o,pos))continue;
    const [sx,sz]=st.roomScale;let score=((cx-orig.cx)*sx)**2+((cz-orig.cz)*sz)**2;
    if(o.type==='console'&&r.kind==='living'&&side!=='bottom')score+=3;
    if((o.type==='washer'||o.type==='dryer')&&side!=='bottom')score+=.2;
    if(!best||score<best.score)best={score,pos,angle:st.angles[o.id]};
   }
  }
  st.positions[o.id]=best?.pos||old;st.angles[o.id]=best?.angle??oldAngle;
 }
}
function alignMounted(room,st){
 const r=ROOMS[room];
 const place=(o,side,fraction)=>{
  const f=objectShape(o,st.variants[o.id]),angles={top:0,left:-90,bottom:180,right:90};
  st.angles[o.id]=angles[side]??0;const b=footprint(st,o);
  const horizontal=side==='top'||side==='bottom',cx=horizontal?RW*fraction:(side==='left'?b.rx+.025:RW-b.rx-.025),cz=horizontal?(side==='top'?b.rz+.025:RD-b.rz-.025):RD*fraction;
  st.positions[o.id]=[clamp(cx,b.rx+.078,RW-b.rx-.078)-f.w/2,clamp(cz,b.rz+.078,RD-b.rz-.078)-f.d/2];
 };
 const win=windowClearance(r),door=doorClearance(r);
 for(const o of r.objects){if(!objectIsVisible(st,o.id))continue;
  if(o.type==='pendant'){const target=['island','table','coffee','bed','desk'].map(id=>getObject(room,id)).find(q=>q&&objectIsVisible(st,q.id));if(target){const b=footprint(st,target),f=objectShape(o,st.variants[o.id]);st.positions[o.id]=[b.cx-f.w/2,b.cz-f.d/2];st.angles[o.id]=st.angles[target.id]||0;clampPosition(st,o);}continue;}
  if(o.type==='tv'&&st.variants[o.id]!=='stand'){const base=getObject(room,'console');if(base&&objectIsVisible(st,base.id)){const b=footprint(st,base),a=st.angles[base.id],side=a===180?'bottom':a===90?'right':a===-90?'left':'top';place(o,side,side==='top'||side==='bottom'?b.cx/RW:b.cz/RD);}continue;}
  if(o.type==='curtains'){if(r.window==='none'){st.visible[o.id]=false;continue;}place(o,r.window||'top',r.windowAt??.5);continue;}
  if(o.type==='mirror'&&(r.kind==='bath'||r.kind==='entry')){
   const target=getObject(room,r.kind==='entry'?'console':'vanity');
   if(target&&objectIsVisible(st,target.id)){const b=footprint(st,target);const a=(st.angles[target.id]||0)%360,side=a===180?'bottom':a===90?'right':a===-90||a===270?'left':'top';place(o,side,side==='top'||side==='bottom'?b.cx/RW:b.cz/RD);continue;}
  }
  if(!['painting','sconce','mirror','radiator'].includes(o.type))continue;
  const original=footprint(st,o);let best=null;
  for(const side of ['top','left','bottom','right'])for(const frac of [.15,.25,.35,.45,.55,.65,.75,.85]){
   place(o,side,frac);const b=footprint(st,o);
   if(win&&intersects(b,win)||door&&intersects(b,door))continue;
   // Don't hang wall decor through tall cabinets.
   if(r.objects.some(q=>q.id!==o.id&&objectIsVisible(st,q.id)&&solid(q)&&q.h>1.2&&intersects(b,footprint(st,q))))continue;
   const distance=(b.cx-original.cx)**2+(b.cz-original.cz)**2+(side==='bottom'||side==='right'?3:0);
   if(!best||distance<best.distance)best={distance,p:[...st.positions[o.id]],a:st.angles[o.id]};
  }
  if(best){st.positions[o.id]=best.p;st.angles[o.id]=best.a;}else st.visible[o.id]=false;
 }
}
function effectiveObject(room,st,id){
 const o=getObject(room,id);
 if(o?.id==='tv'&&o?.type==='tv'&&st.variants.tv==='stand'&&objectIsVisible(st,'console'))return getObject(room,'console');
 return o;
}
function furnitureUnit(st,o){
 const [sx,sz]=st.roomScale||[1,1],base=Math.min(sx,sz,1);
 if(st.roomKind==='entry')return Math.min(.87,Math.max(.68,base));
 if(st.roomKind==='office')return Math.min(.85,Math.max(.70,base));
 if(st.roomKind==='kitchen'&&['kitchen','fridge'].includes(o.type))return base;
 return Math.max(.66,base);
}
function footprint(st,o,p=st.positions[o.id]){
 const f=objectShape(o,st.variants[o.id]),angle=(st.angles[o.id]||0)*PI/180,c=Math.abs(Math.cos(angle)),sn=Math.abs(Math.sin(angle)),[sx,sz]=st.roomScale||[1,1],unit=furnitureUnit(st,f);
 const cx=p[0]+f.w/2,cz=p[1]+f.d/2,ww=f.w*unit,dd=f.d*unit;
 return {cx,cz,rx:(ww*c+dd*sn)/(2*sx),rz:(ww*sn+dd*c)/(2*sz),w:f.w,d:f.d,angle,physical:{cx:cx*sx,cz:cz*sz,w:ww,d:dd,angle}};
}
function clampPosition(st,o){
 const b=footprint(st,o);if(b.rx*2>RW-.16||b.rz*2>RD-.16)return false;
 st.positions[o.id]=[clamp(b.cx,b.rx+.08,RW-b.rx-.08)-b.w/2,clamp(b.cz,b.rz+.08,RD-b.rz-.08)-b.d/2];return true;
}
const mounted=new Set(['painting','pendant','sconce','curtains','mirror','radiator','tv']);
function solid(o){return !mounted.has(o.type);}
function intersects(a,b){
 a=a.physical||a;b=b.physical||b;
 // Separating-axis test for rotated rectangular footprints; less restrictive than bounding boxes.
 const u=[Math.cos(a.angle),Math.sin(a.angle)],v=[-u[1],u[0]],p=[Math.cos(b.angle),Math.sin(b.angle)],q=[-p[1],p[0]];
 const dot=(x,y)=>x[0]*y[0]+x[1]*y[1],dist=[b.cx-a.cx,b.cz-a.cz];
 return [u,v,p,q].every(axis=>Math.abs(dot(dist,axis))<Math.abs(dot(u,axis))*a.w/2+Math.abs(dot(v,axis))*a.d/2+Math.abs(dot(p,axis))*b.w/2+Math.abs(dot(q,axis))*b.d/2+.025);
}
function doorClearance(r){
 const side=r.door;if(!side||side==='none')return null;
 const [w,d]=roomSize(r),horizontal=side==='top'||side==='bottom';
 const dw=Math.min(RW*.42,.90/w*RW),dd=Math.min(RD*.42,.90/d*RD),depthX=Math.min(RW*.35,.78/w*RW),depthZ=Math.min(RD*.35,.78/d*RD);
 const center=clamp(r.doorAt??.5,.13,.87);
 const f=horizontal?{cx:clamp(RW*center,dw/2,RW-dw/2),cz:side==='top'?depthZ/2:RD-depthZ/2,w:dw,d:depthZ,angle:0}:{cx:side==='left'?depthX/2:RW-depthX/2,cz:clamp(RD*center,dd/2,RD-dd/2),w:depthX,d:dd,angle:0};
 f.physical={cx:f.cx*w/RW,cz:f.cz*d/RD,w:f.w*w/RW,d:f.d*d/RD,angle:0};return f;
}
function changeOpening(states,id,key,value){
 const r=ROOMS[id];if(!r||!['door','window','doorAt','windowAt'].includes(key))return false;
 if(r.kind==='entry' && (key.startsWith('window') || key==='door'))return false;
 r[key]=key.endsWith('At')?clamp(Number(value),.15,.85):value;
 if(key.startsWith('window')){const curtain=r.objects.find(o=>o.type==='curtains');if(curtain&&objectIsVisible(states[id],curtain.id))alignMounted(id,states[id]);}
 const door=doorClearance(r);
 return !!(door&&r.objects.some(o=>solid(o)&&objectIsVisible(states[id],o.id)&&intersects(footprint(states[id],o),door)));
}
function windowClearance(r){
 const side=r.window;if(!side||side==='none')return null;
 const [w,d]=roomSize(r),horizontal=side==='top'||side==='bottom',length=Math.min(1.6,(horizontal?w:d)*.58),center=clamp((horizontal?w:d)*(r.windowAt??.5),length/2,(horizontal?w:d)-length/2);
 return horizontal?{cx:center,cz:side==='top'?.24:d-.24,w:length+.08,d:.48,angle:0}:{cx:side==='left'?.24:w-.24,cz:center,w:.48,d:length+.08,angle:0};
}
function canPlace(room,st,o,pos=st.positions[o.id],ignore=null){
 const f=footprint(st,o,pos);if(f.cx-f.rx<.069||f.cz-f.rz<.069||f.cx+f.rx>RW-.069||f.cz+f.rz>RD-.069)return false;
 if(!solid(o))return true;
 const r=ROOMS[room],door=doorClearance(r);if(door&&intersects(f,door))return false;
 const window=windowClearance(r);
 if(window&&o.type!=='kitchen'&&objectShape(o,st.variants[o.id]).h>1.12&&intersects(f,window))return false;
 return ROOMS[room].objects.every(q=>q.id===o.id||!solid(q)||!objectIsVisible(st,q.id)||(ignore&&!ignore.has(q.id))||!intersects(f,footprint(st,q)));
}
function findSpace(room,st,o,ignore=null){
 const original=st.positions[o.id];if(clampPosition(st,o)&&canPlace(room,st,o,st.positions[o.id],ignore))return true;
 let best=null,dist=Infinity;
 for(let x=-2;x<RW;x+=.15)for(let z=-2;z<RD;z+=.15){
   const dd=(x-original[0])**2+(z-original[1])**2;
   if(dd<dist&&canPlace(room,st,o,[x,z],ignore)){best=[x,z];dist=dd;}
 }
 st.positions[o.id]=best||original;return !!best;
}
function normalizeLayout(room,st){
 const placed=new Set();
 for(const o of ROOMS[room].objects){
   if(!objectIsVisible(st,o.id)){clampPosition(st,o);continue;}
   if(!findSpace(room,st,o,placed))st.visible[o.id]=false;
   else placed.add(o.id);
 }
}
function moveObject(states,room,id,dx,dz){
 const st=states[room],def=effectiveObject(room,st,id);if(!def||!objectIsVisible(st,id))return false;
 const p=[...st.positions[def.id]];st.positions[def.id]=[p[0]+dx,p[1]+dz];
 if(!clampPosition(st,def)||!canPlace(room,st,def)){st.positions[def.id]=p;return false;}
 st.layout='custom';return true;
}
function rotateObject(states,room,id,deg){
 const st=states[room],def=effectiveObject(room,st,id);if(!def||!objectIsVisible(st,id))return false;
 const prev=st.angles[def.id]||0,old=[...st.positions[def.id]];st.angles[def.id]=((prev+deg)%360+360)%360;
 if(!clampPosition(st,def)||!canPlace(room,st,def)){st.angles[def.id]=prev;st.positions[def.id]=old;return false;}
 st.layout='custom';return true;
}
function setVariant(states,room,id,value){
 const o=getObject(room,id);if(!o||!VARIANTS[o.type]?.some(v=>v[0]===value))return false;
 const st=states[room],old={v:st.variants[id],p:[...st.positions[id]],a:st.angles[id]};
 st.variants[id]=value;
 if(o.type==='tv'&&value!=='stand'){st.positions[id]=[3.4,.12];st.angles[id]=0;}
 if(!clampPosition(st,o)||(objectIsVisible(st,id)&&!canPlace(room,st,o))){st.variants[id]=old.v;st.positions[id]=old.p;st.angles[id]=old.a;return false;}
 st.layout='custom';return true;
}
function toggleObject(states,room,id){
 const o=getObject(room,id);if(!o)return false;const st=states[room],adding=!objectIsVisible(st,id);
 if(adding&&!findSpace(room,st,o))return false;
 st.visible[id]=adding;st.layout='custom';return adding;
}
const STYLE_PRESETS={
 natural:{wall:'ivory',floor:'oak',fabric:'cream',finish:'paint',texture:'linen',temperature:'warm',light:80},
 nordic:{wall:'white',floor:'ash',fabric:'blue',finish:'paint',texture:'wool',temperature:'day',light:94},
 classic:{wall:'sand',floor:'herringbone',fabric:'rose',finish:'panel',texture:'velvet',temperature:'warm',light:77},
 moody:{wall:'forest',floor:'walnut',fabric:'amber',finish:'panel',texture:'boucle',temperature:'warm',light:54}
};
function applyStyle(st,id){if(!STYLE_PRESETS[id])return false;Object.assign(st,STYLE_PRESETS[id]);st.style=id;return true;}

function setObjectColor(states,room,id,value){if(!getObject(room,id)||!OBJECT_COLORS.some(c=>c.id===value))return false;states[room].colors[id]=value;return true;}
// Test harness and local preview can use the same real model code.
if(typeof module!=='undefined'&&module.exports)module.exports={ROOMS,renderPlan,buildingRooms,replaceRooms,roomSize,locationAvailable,totalArea,makeRoom,roomPosition,WALLS,FABRICS,FLOORS,FINISHES,VARIANTS,OBJECT_COLORS,makeStates,baseState,renderModel,applyLayout,moveObject,hitPolygon,setVariant,toggleObject,setObjectColor,objectShape,applyStyle,STYLE_PRESETS,rotateObject,footprint,effectiveObject,canPlace,intersects,changeOpening,LAYOUT_PRESETS};
if(typeof document==='undefined')return;
const root=document.querySelector('#interior-studio');
if(!root)return;
const canvas=root.querySelector('#studio-canvas'),ctx=canvas.getContext('2d'),wrap=root.querySelector('#studio-canvas-wrap'),markers=root.querySelector('#studio-room-markers'),viewEl=root.querySelector('#studio-view');
const $=id=>root.querySelector('#'+id);
const title=$('studio-room-title'),hint=$('studio-instruction'),selectedText=$('studio-selection'),overviewPanel=$('studio-overview'),roomPanel=$('studio-room-controls'),reset=$('studio-reset');
if(!ctx){hint.textContent='В этом браузере недоступно отображение Canvas.';return;}
let building='apartment',planSelected='living',roomSequence=0,yaw=.62,zoom=1,plansByBuilding={},undoStack=[];
replaceRooms(buildingRooms(building));
let states=makeStates(),view='plan',activePanel='finish',selected=null,finishSelection='wall',geometry=null,logicalW=820,logicalH=620,drag=null,raf=0;
const showFurnitureStatus=message=>{$('studio-item-hint').textContent=message;};
const planPanel=$('studio-plan-controls'),planStatus=$('studio-plan-status'),planRoom=$('studio-plan-room');
const planWidth=$('studio-plan-width'),planDepth=$('studio-plan-depth'),planName=$('studio-plan-name');
const roomTabs=$('studio-room-tabs'),roomList=$('studio-room-list');
const writePlanStatus=t=>{planStatus.textContent=t;};
const roundPlan=n=>Math.round(n*4)/4;
function snapshotPlan(){undoStack.push({rooms:clone(ROOMS),states:clone(states),selected:planSelected});if(undoStack.length>30)undoStack.shift();}
function updatePlanButtons(){
 const ids=Object.keys(ROOMS),key=ids.map(id=>id+':'+ROOMS[id].name).join('|');if(roomTabs.dataset.key===key)return;
 roomTabs.dataset.key=key;roomTabs.replaceChildren();roomList.replaceChildren();planRoom.replaceChildren();
 const all=document.createElement('button');all.type='button';all.dataset.room='overview';all.textContent='Всё жильё';roomTabs.append(all);
 for(const id of ids){
  const option=document.createElement('option');option.value=id;option.textContent=ROOMS[id].name;planRoom.append(option);
  for(const [container,attr,cls] of [[roomTabs,'room',''],[roomList,'enterRoom','studio-start-room']]){
   const b=document.createElement('button');b.type='button';b.dataset[attr]=id;b.textContent=ROOMS[id].name;if(cls)b.className=cls;container.append(b);
  }
 }
}
function syncPlanUI(){
 if(!ROOMS[planSelected])planSelected=Object.keys(ROOMS)[0];
 const r=ROOMS[planSelected],dims=roomSize(r);planRoom.value=planSelected;planWidth.value=dims[0];planDepth.value=dims[1];planName.value=r.name;
 $('studio-plan-door').disabled=r.kind==='entry';$('studio-plan-door').value=r.door||'bottom';$('studio-plan-window').value=r.window||'none';$('studio-door-at').value=Math.round((r.doorAt??.5)*100);$('studio-window-at').value=Math.round((r.windowAt??.5)*100);$('studio-door-at').disabled=r.door==='none';$('studio-window-at').disabled=r.window==='none'||r.kind==='entry';$('studio-plan-window').disabled=r.kind==='entry';$('studio-plan-window').closest('label').hidden=r.kind==='entry';$('studio-window-at').closest('label').hidden=r.kind==='entry';$('studio-plan-door').closest('label').firstChild.textContent=r.kind==='entry'?'Входная дверь':'Дверь';$('studio-door-at').closest('label').firstChild.textContent=r.kind==='entry'?'Сдвиг входной двери':'Сдвиг двери';
 $('studio-remove-room').disabled=Object.keys(ROOMS).length<2;$('studio-undo-plan').disabled=!undoStack.length;
}
function updatePlanSize(){
 const r=ROOMS[planSelected],size=[roundPlan(Number(planWidth.value)),roundPlan(Number(planDepth.value))];
 if(!size.every(n=>Number.isFinite(n)&&n>=2.5&&n<=9)){writePlanStatus('Размеры должны быть от 2,5 до 9 м.');syncPlanUI();return;}
 if(!locationAvailable(r.origin,size,planSelected)){writePlanStatus('Новый размер пересекает соседнее помещение. Сначала переместите комнату.');syncPlanUI();return;}
 const previousSize=[...r.size],previousState=clone(states[planSelected]);snapshotPlan();r.size=size;states[planSelected].roomScale=[size[0]/RW,size[1]/RD];normalizeLayout(planSelected,states[planSelected]);alignMounted(planSelected,states[planSelected]);
 if(r.objects.some(o=>previousState.visible[o.id]&&!states[planSelected].visible[o.id])){r.size=previousSize;states[planSelected]=previousState;undoStack.pop();writePlanStatus('Для такого размера недостаточно места. Уберите часть мебели или увеличьте помещение.');syncPlanUI();return;}
 writePlanStatus('Размеры обновлены');syncControls();schedule();
}
function movePlan(dx,dz,record=true){
 const r=ROOMS[planSelected],origin=[roundPlan(r.origin[0]+dx),roundPlan(r.origin[1]+dz)];
 if(!locationAvailable(origin,roomSize(r),planSelected)){writePlanStatus('Пересечение помещений или границы плана');return false;}
 if(record)snapshotPlan();r.origin=origin;writePlanStatus('');syncControls();schedule();return true;
}
planRoom.addEventListener('change',()=>{planSelected=planRoom.value;writePlanStatus('');syncControls();schedule();});
planWidth.addEventListener('change',updatePlanSize);planDepth.addEventListener('change',updatePlanSize);
planName.addEventListener('change',()=>{const val=planName.value.trim();if(!val){syncPlanUI();return;}snapshotPlan();ROOMS[planSelected].name=val;syncControls();schedule();});
function editOpening(id,key,value){const blocked=changeOpening(states,id,key,value);writePlanStatus(blocked?'У двери стоит мебель - освободите проход':'Проём обновлён');syncControls();schedule();}
for(const [id,key] of [['studio-plan-door','door'],['studio-plan-window','window']])$(id).addEventListener('change',()=>{snapshotPlan();editOpening(planSelected,key,$(id).value);});
for(const [id,key] of [['studio-door-at','doorAt'],['studio-window-at','windowAt']]){
 let saved=false;
 $(id).addEventListener('input',()=>{if(!saved){snapshotPlan();saved=true;}editOpening(planSelected,key,Number($(id).value)/100);});
 $(id).addEventListener('change',()=>{saved=false;});$(id).addEventListener('blur',()=>{saved=false;});
}
root.querySelectorAll('[data-plan-move]').forEach(b=>b.addEventListener('click',()=>{let d={left:[-.25,0],right:[.25,0],up:[0,-.25],down:[0,.25]}[b.dataset.planMove];movePlan(...d);}));
$('studio-add-room').addEventListener('click',()=>{
 if(Object.keys(ROOMS).length>=10){writePlanStatus('В одном эскизе можно разместить до десяти помещений.');return;}
 const type=$('studio-add-type').value,size=type==='entry'?[3,2.75]:[3.75,3.5],origin=roomPosition(size);
 if(!origin){writePlanStatus('На чертеже нет свободного места. Переместите помещения или уменьшите их размеры.');return;}
 snapshotPlan();let id='room'+(++roomSequence);while(ROOMS[id])id='room'+(++roomSequence);
 const name=ROOM_NAMES[type],count=Object.values(ROOMS).filter(r=>r.name.startsWith(name)).length;
 ROOMS[id]=makeRoom(type,count?name+' '+(count+1):name,size,origin);states[id]=baseState(id);if($('studio-add-empty').checked)applyLayout(states,id,'empty');
 planSelected=id;writePlanStatus('Помещение добавлено');syncControls();schedule();
});
$('studio-empty-plan').addEventListener('click',()=>{snapshotPlan();replaceRooms({living:makeRoom('living','Гостиная',[4.5,4],[0,0])});states=makeStates();applyLayout(states,'living','empty');planSelected='living';catalog.dataset.room='';writePlanStatus('Пустой эскиз. Добавьте нужные помещения.');syncControls();schedule();});
$('studio-remove-room').addEventListener('click',()=>{
 if(Object.keys(ROOMS).length<2)return;snapshotPlan();delete ROOMS[planSelected];delete states[planSelected];planSelected=Object.keys(ROOMS)[0];writePlanStatus('Помещение удалено');syncControls();schedule();
});
$('studio-undo-plan').addEventListener('click',()=>{
 const snap=undoStack.pop();if(!snap)return;replaceRooms(snap.rooms);states=snap.states;planSelected=snap.selected;catalog.dataset.room='';writePlanStatus('Изменение отменено');syncControls();schedule();
});
$('studio-building').addEventListener('change',()=>{
 const type=$('studio-building').value;if(type===building)return;
 plansByBuilding[building]={rooms:clone(ROOMS),states:clone(states),selected:planSelected,undo:undoStack};
 building=type;const saved=plansByBuilding[type];replaceRooms(saved?saved.rooms:buildingRooms(type));states=saved?saved.states:makeStates();undoStack=saved?saved.undo:[];planSelected=saved?.selected||Object.keys(ROOMS)[0];catalog.dataset.room='';geometry=null;drag=null;view='plan';viewEl.dataset.room='plan';writePlanStatus('');syncControls();schedule();
});
$('studio-furnish-room').addEventListener('click',()=>enter(planSelected));
$('studio-plan-mode').addEventListener('click',()=>{if(ROOMS[view])planSelected=view;enter('plan');});
$('studio-3d-mode').addEventListener('click',()=>{if(view==='plan')enter('overview');});
$('studio-rotate-left').addEventListener('click',()=>{yaw=Math.max(.27,yaw-.13);schedule();});
$('studio-rotate-right').addEventListener('click',()=>{yaw=Math.min(1.12,yaw+.13);schedule();});
roomTabs.addEventListener('click',e=>{const b=e.target.closest('[data-room]');if(b){if(view==='plan'&&ROOMS[b.dataset.room]){planSelected=b.dataset.room;writePlanStatus('');syncControls();schedule();}else enter(b.dataset.room);}});
roomList.addEventListener('click',e=>{const b=e.target.closest('[data-enter-room]');if(b)enter(b.dataset.enterRoom);});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const wallOptions=$('studio-wall-options'),fabricOptions=$('studio-fabric-options'),lightSlider=$('studio-light'),catalog=$('studio-catalog'),variantSelect=$('studio-variant'),toggle=$('studio-toggle-object'),reposition=$('studio-reset-object');
function buildSwatches(target,items,key){
 for(const item of items){const b=document.createElement('button');b.type='button';b.dataset[key]=item.id;b.setAttribute('aria-label',item.name);b.title=item.name;b.style.setProperty('--swatch',item.color);const dot=document.createElement('span');dot.className='studio-colour';b.append(dot);target.append(b);}
}
function buildChoices(target,items,key){
 for(const item of items){const b=document.createElement('button');b.type='button';b.dataset[key]=item.id;b.textContent=item.name;if(item.color){const dot=document.createElement('i');dot.style.background=item.color;dot.setAttribute('aria-hidden','true');b.prepend(dot);}target.append(b);}
}
buildSwatches(wallOptions,WALLS,'wall');buildSwatches(fabricOptions,FABRICS,'fabric');
buildChoices($('studio-floor-options'),FLOORS,'floor');buildChoices($('studio-finish-options'),FINISHES,'finish');
buildSwatches($('studio-object-colors'),OBJECT_COLORS,'objectColor');
function press(selector,key,value){
 root.querySelectorAll(selector).forEach(b=>{const on=b.dataset[key]===value;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
}
function choosePanel(id){
 activePanel=id;press('[data-panel]','panel',id);
 root.querySelectorAll('[data-panel-content]').forEach(el=>{el.hidden=el.dataset.panelContent!==id;});
}
function syncCatalog(){
 const r=ROOMS[view],st=states[view];
 if(catalog.dataset.room!==view){
   catalog.replaceChildren();
   for(const o of r.objects){const b=document.createElement('button');b.type='button';b.dataset.catalogItem=o.id;
     const dot=document.createElement('i');dot.className='catalog-state';dot.setAttribute('aria-hidden','true');
     const label=document.createElement('span');label.textContent=o.name;
     b.append(dot,label);catalog.append(b);}
   catalog.dataset.room=view;
 }
 if(!getObject(view,selected))selected=r.objects.find(o=>objectIsVisible(st,o.id))?.id||r.objects[0].id;
 for(const b of catalog.querySelectorAll('[data-catalog-item]')){
   const id=b.dataset.catalogItem,o=getObject(view,id),present=objectIsVisible(st,id);
   b.classList.toggle('present',present);b.classList.toggle('active',id===selected);
   b.setAttribute('aria-pressed',String(id===selected));b.setAttribute('aria-label',o.name+(present?', в комнате':', можно добавить'));
   b.title=o.name+(present?' - в комнате':' - можно добавить');b.hidden=!o.name.toLocaleLowerCase('ru').includes($('studio-catalog-search').value.toLocaleLowerCase('ru').trim());
 }
 $('studio-object-count').textContent=r.objects.filter(o=>objectIsVisible(st,o.id)).length+' из '+r.objects.length;
 const o=getObject(view,selected),present=objectIsVisible(st,selected);
 const upholstered=['sofa','chair','bed','bench','stool','diningchair','curtains','towel','cushions','basket','screen'].includes(o.type);$('studio-item-texture-wrap').hidden=!upholstered;$('studio-item-texture').value=st.objectTextures[o.id]||'auto';
 $('studio-object-name').textContent=o.name;$('studio-object-status').textContent=present?'В комнате':'Не добавлен';
 toggle.textContent=present?'Убрать из комнаты':'Добавить в комнату';toggle.classList.toggle('add',!present);
 reposition.disabled=!present; $('studio-duplicate-object').disabled=!present||r.objects.length>=48;
 const effective=effectiveObject(view,st,selected);
 $('studio-angle').textContent=(st.angles[effective.id]||0)+'°';
 root.querySelectorAll('[data-turn]').forEach(b=>b.disabled=!present);
 const opts=VARIANTS[o.type]||[['default','Стандартный']];
 const key=view+':'+o.id;
 if(variantSelect.dataset.item!==key){
   variantSelect.replaceChildren();for(const [id,label] of opts){const opt=document.createElement('option');opt.value=id;opt.textContent=label;variantSelect.append(opt);}
   variantSelect.dataset.item=key;
 }
 variantSelect.value=st.variants[selected];
 press('[data-object-color]','objectColor',st.colors[selected]);
 $('studio-object-color-name').textContent=OBJECT_COLORS.find(c=>c.id===st.colors[selected])?.name||'';
 root.querySelectorAll('[data-move]').forEach(b=>b.disabled=!present);
 $('studio-item-hint').textContent=o.type==='tv'?'Телевизор на тумбе поворачивается и перемещается вместе с ней.':!present?'Добавьте предмет, чтобы разместить его в комнате.':!o.move?'Этот элемент закреплён. Можно изменить его вид или убрать.':'Перемещайте предмет на макете или с помощью кнопок.';
 syncSelectionLabel();
}
function syncSelectionLabel(){
 // Keep the selection label independent of whether the furniture is already on the canvas.
 let label='';
 if(view==='plan')label=ROOMS[planSelected]?.name||'План жилья';
 else if(view==='overview')label=building==='house'?'Дом целиком':'Квартира целиком';
 else if(ROOMS[view]){
  const st=states[view],o=getObject(view,selected);
  if(activePanel==='furniture'&&o){
   label=o.name+(objectIsVisible(st,o.id)?'':' · не добавлен');
  }else if(activePanel==='lighting'){
   label='Свет: '+(tempNames[st.temperature]||st.temperature)+' · '+st.light+'%';
  }else{
   const choices={wall:['Стены',WALLS],floor:['Пол',FLOORS],finish:['Отделка стен',FINISHES],fabric:['Текстиль',FABRICS]};
   const item=choices[finishSelection];
   if(item)label=item[0]+': '+(item[1].find(x=>x.id===st[finishSelection])?.name||st[finishSelection]);
   else if(finishSelection==='texture')label='Фактура: '+(textureNames[st.texture]||st.texture);
   else if(finishSelection==='rug'&&ROOMS[view].rug)label='Ковёр'+(st.rug?'':' · не добавлен');
   else if(finishSelection==='style'&&st.style)label='Концепция: '+({natural:'Натуральная',nordic:'Сканди',classic:'Классика',moody:'Тёмная'}[st.style]||st.style);
   else label='Стены: '+(WALLS.find(x=>x.id===st.wall)?.name||st.wall);
  }
 }
 const next='Выбрано: '+(label||'-');
 if(selectedText.textContent!==next)selectedText.textContent=next;
}
function syncControls(){
 updatePlanButtons();press('[data-room]','room',view==='plan'?planSelected:view);
 const isPlan=view==='plan',isOverview=view==='overview';
 planPanel.hidden=!isPlan;overviewPanel.hidden=!isOverview;roomPanel.hidden=isPlan||isOverview;
 $('studio-plan-mode').setAttribute('aria-pressed',String(isPlan));$('studio-3d-mode').setAttribute('aria-pressed',String(!isPlan));
 $('studio-angle-control').hidden=isPlan;$('studio-zoom-controls').hidden=isPlan;
 $('studio-area-metric').textContent=(isPlan||isOverview?totalArea():roomSize(ROOMS[view]).reduce((a,b)=>a*b)).toFixed(1).replace('.',',')+' м²';
 if(isPlan){syncPlanUI();title.textContent=building==='house'?'План дома':'План квартиры';hint.textContent='На плане можно перемещать комнаты, окна и двери.';syncSelectionLabel();reset.textContent='Сбросить план';return;}
 if(isOverview){title.textContent=building==='house'?'Дом целиком':'Квартира целиком';hint.textContent='Выберите комнату на макете.';syncSelectionLabel();reset.textContent='Сбросить всё';return;}
 const st=states[view];overviewPanel.hidden=true;roomPanel.hidden=false;title.textContent=ROOMS[view].name;hint.textContent=activePanel==='furniture'?'Мебель можно выбирать и перемещать на макете.':activePanel==='lighting'?'Настройте температуру и яркость освещения.':ROOMS[view].rug?'Ковёр можно перемещать прямо на макете.':'Настройте материалы и цвета комнаты.';reset.textContent='Сбросить комнату';
 choosePanel(activePanel);
 const layouts=LAYOUT_PRESETS[ROOMS[view].kind]||LAYOUT_PRESETS.living,layoutBox=$('studio-layout-options'),layoutKey=ROOMS[view].kind;
 if(layoutBox.dataset.kind!==layoutKey){layoutBox.dataset.kind=layoutKey;layoutBox.replaceChildren();for(const [id,preset] of Object.entries(layouts)){const b=document.createElement('button');b.type='button';b.dataset.layout=id;b.textContent=preset[0];layoutBox.append(b);}const empty=document.createElement('button');empty.type='button';empty.dataset.layout='empty';empty.textContent='Пустая комната';layoutBox.append(empty);}
 $('studio-layout-note').textContent=layouts[st.layout]?.[1]||(st.layout==='empty'?'Начните с чистого пространства':'Индивидуальная расстановка');
 for(const key of['wall','fabric','floor','finish','texture','temperature','layout'])press('[data-'+key+']',key,st[key]);
 press('[data-style]','style',st.style||'');
 $('studio-rug').hidden=!ROOMS[view].rug;$('rug-editor').hidden=!ROOMS[view].rug||!st.rug;$('rug-color').value=st.rugColor||'#c9ab89';$('rug-size').value=(st.rugScale||1)*100;$('rug-x').value=(st.rugX??(rugGeometry(ROOMS[view],st)[0]/Math.max(.01,RW-rugGeometry(ROOMS[view],st)[2])))*100;$('rug-z').value=(st.rugZ??(rugGeometry(ROOMS[view],st)[1]/Math.max(.01,RD-rugGeometry(ROOMS[view],st)[3])))*100;
 $('studio-rug').hidden=!ROOMS[view].rug;$('studio-rug').textContent=st.rug?'Ковёр: есть':'Ковёр: нет';$('studio-rug').setAttribute('aria-pressed',String(st.rug));
 $('studio-wall-name').textContent=WALLS.find(x=>x.id===st.wall).name;
 $('studio-fabric-name').textContent=FABRICS.find(x=>x.id===st.fabric).name;
 lightSlider.value=st.light;$('studio-light-value').textContent=st.light+'%';
 const presets={morning:['day',85],work:['neutral',100],evening:['warm',55],night:['warm',13]};
 const mode=Object.keys(presets).find(k=>presets[k][0]===st.temperature&&presets[k][1]===st.light);
 press('[data-light-preset]','lightPreset',mode||'');
 syncCatalog();
}
function draw(){
 raf=0;const dpr=Math.min(devicePixelRatio||1,drag?1.25:2),w=Math.max(1,wrap.clientWidth),h=Math.max(1,wrap.clientHeight);
 if(w<10||h<10)return;
 logicalW=w;logicalH=h;if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
 ctx.setTransform(dpr,0,0,dpr,0,0);geometry=view==='plan'?renderPlan(ctx,w,h,states,planSelected,drag?.room==='plan'?drag.geometry:null):renderModel(ctx,w,h,view,states,activePanel==='furniture'?selected:null,{yaw,zoom});
 markers.hidden=view!=='overview';if(view==='overview'){
   for(const b of [...markers.children])if(!ROOMS[b.dataset.marker])b.remove();
   for(const r of geometry.rooms){let b=markers.querySelector('[data-marker="'+r.id+'"]');if(!b){b=document.createElement('button');b.type='button';b.dataset.marker=r.id;b.textContent=ROOMS[r.id].name;b.addEventListener('click',()=>enter(r.id));markers.append(b);}b.textContent=ROOMS[r.id].name;b.style.left=r.marker[0]/w*100+'%';b.style.top=r.marker[1]/h*100+'%';}
 }
}
$('studio-zoom-in').addEventListener('click',()=>{zoom=Math.min(1.65,zoom+.1);schedule();});$('studio-zoom-out').addEventListener('click',()=>{zoom=Math.max(.65,zoom-.1);schedule();});$('studio-zoom-reset').addEventListener('click',()=>{zoom=1;schedule();});
function schedule(){if(!raf)raf=requestAnimationFrame(draw);}
textureRepaint=schedule;
$('studio-catalog-search').addEventListener('input',()=>{if(ROOMS[view])syncCatalog();});
$('studio-duplicate-object').addEventListener('click',()=>{if(!ROOMS[view]||!selected)return;const r=ROOMS[view],old=getObject(view,selected),st=states[view];if(!old||r.objects.length>=48)return;let id=old.id+'_copy';while(getObject(view,id))id+='_2';const copy=clone(old);copy.id=id;copy.name=old.name+' (копия)';copy.optional=true;r.objects.push(copy);for(const k of ['variants','colors','angles','objectTextures'])st[k][id]=st[k][selected];st.visible[id]=false;st.positions[id]=[...st.positions[selected]];if(!toggleObject(states,view,id)){r.objects.pop();for(const k of ['variants','colors','angles','objectTextures','visible','positions'])delete st[k][id];showFurnitureStatus('Для копии не хватает свободного места.');return;}selected=id;catalog.dataset.room='';$('studio-catalog-search').value='';syncControls();schedule();});
function enter(id){
 if(id!=='overview'&&id!=='plan'&&!ROOMS[id])return;if(view===id){syncControls();schedule();return;}
 view=id;selected=null;drag=null;activePanel='finish';finishSelection='wall';$('studio-catalog-search').value='';if(ROOMS[id])planSelected=id;viewEl.dataset.room=id;syncControls();schedule();
 if(!reduced.matches){wrap.classList.remove('studio-entering');void wrap.offsetWidth;wrap.classList.add('studio-entering');}
}
root.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{choosePanel(b.dataset.panel);syncControls();schedule();}));
for(const key of['wall','fabric','floor','finish','texture','temperature'])root.querySelectorAll('[data-'+key+']').forEach(b=>b.addEventListener('click',()=>{
 if(!ROOMS[view])return;states[view][key]=b.dataset[key];states[view].style=null;if(key!=='temperature')finishSelection=key;syncControls();schedule();
}));
root.querySelectorAll('[data-style]').forEach(b=>b.addEventListener('click',()=>{if(ROOMS[view]){applyStyle(states[view],b.dataset.style);finishSelection='style';syncControls();schedule();}}));
for(const [id,key] of [['rug-color','rugColor'],['rug-size','rugScale'],['rug-x','rugX'],['rug-z','rugZ']])$(id).addEventListener('input',()=>{if(ROOMS[view]){states[view][key]=id==='rug-color'?$(id).value:Number($(id).value)/100;finishSelection='rug';syncSelectionLabel();schedule();}});
$('studio-rug').addEventListener('click',()=>{if(ROOMS[view]){states[view].rug=!states[view].rug;finishSelection='rug';syncControls();schedule();}});
catalog.addEventListener('click',e=>{const b=e.target.closest('[data-catalog-item]');if(!b||!ROOMS[view])return;selected=b.dataset.catalogItem;syncControls();schedule();});
toggle.addEventListener('click',()=>{if(ROOMS[view]&&selected){const adding=!objectIsVisible(states[view],selected),ok=toggleObject(states,view,selected);syncControls();if(adding&&!ok)showFurnitureStatus('Нет свободного места. Уберите или передвиньте другие предметы.');schedule();}});
reposition.addEventListener('click',()=>{if(!ROOMS[view]||!selected)return;const st=states[view],o=effectiveObject(view,st,selected);if(o){const old=[...st.positions[o.id]],angle=st.angles[o.id];st.positions[o.id]=[...o.a];st.angles[o.id]=defaultAngle(ROOMS[view],o);if(!clampPosition(st,o)||!canPlace(view,st,o)){st.positions[o.id]=old;st.angles[o.id]=angle;syncControls();showFurnitureStatus('Первоначальное место занято.');return;}st.layout='custom';syncControls();schedule();}});
$('studio-item-texture').addEventListener('change',()=>{if(ROOMS[view]&&selected){states[view].objectTextures[selected]=$('studio-item-texture').value;syncControls();schedule();}});
variantSelect.addEventListener('change',()=>{if(ROOMS[view]&&selected){const ok=setVariant(states,view,selected,variantSelect.value);syncControls();if(!ok)showFurnitureStatus('Для этого варианта нужно больше свободного места.');schedule();}});
root.querySelectorAll('[data-object-color]').forEach(b=>b.addEventListener('click',()=>{if(ROOMS[view]&&selected){setObjectColor(states,view,selected,b.dataset.objectColor);syncControls();schedule();}}));
lightSlider.addEventListener('input',()=>{if(ROOMS[view]){states[view].light=Number(lightSlider.value);states[view].style=null;syncControls();schedule();}});
root.querySelectorAll('[data-light-preset]').forEach(b=>b.addEventListener('click',()=>{if(!ROOMS[view])return;const presets={morning:['day',85],work:['neutral',100],evening:['warm',55],night:['warm',13]};[states[view].temperature,states[view].light]=presets[b.dataset.lightPreset];states[view].style=null;syncControls();schedule();}));
$('studio-layout-options').addEventListener('click',e=>{const b=e.target.closest('[data-layout]');if(b&&ROOMS[view]){applyLayout(states,view,b.dataset.layout);selected=null;syncControls();schedule();}});
root.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('click',()=>{if(ROOMS[view]&&selected){const ok=rotateObject(states,view,selected,Number(b.dataset.turn));syncControls();if(!ok)showFurnitureStatus('Повороту мешает соседний предмет или стена.');schedule();}}));
root.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>{
 if(!ROOMS[view]||!selected)return;const dir={left:[-.2,0],right:[.2,0],front:[0,.2],back:[0,-.2]}[b.dataset.move];const ok=moveObject(states,view,selected,...dir);syncControls();if(!ok)showFurnitureStatus('Дальше мебель не помещается.');schedule();
}));
reset.addEventListener('click',()=>{if(view==='plan'||view==='overview'){snapshotPlan();replaceRooms(buildingRooms(building));states=makeStates();planSelected=Object.keys(ROOMS)[0];catalog.dataset.room='';writePlanStatus('Исходная планировка восстановлена');}else states[view]=baseState(view);syncControls();schedule();});
const xy=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*logicalW/r.width,(e.clientY-r.top)*logicalH/r.height];};
canvas.addEventListener('pointerdown',e=>{
 if(!geometry)return;const p=xy(e);
 if(view==='overview'){
  const target=geometry.rooms.find(r=>hitPolygon(p,r.pts))||geometry.rooms.slice().reverse().find(r=>p[0]>=r.b.x0&&p[0]<=r.b.x1&&p[1]>=r.b.y0&&p[1]<=r.b.y1);
  if(target)enter(target.id);return;
 }
 if(view==='plan'){
  const near=(h)=>{const a=h.p,b=h.q,dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);};
  const opening=(geometry.openings||[]).filter(h=>near(h)<=5).sort((a,b)=>{const delta=near(a)-near(b);return Math.abs(delta)>.5?delta:Number(b.id===planSelected)-Number(a.id===planSelected);})[0];
  if(opening){planSelected=opening.id;syncControls();const target=geometry.rooms.find(r=>r.id===opening.id);drag={pointer:e.pointerId,room:'plan',kind:'opening',opening,rect:target.b,geometry:{scale:geometry.scale,ox:geometry.ox,oy:geometry.oy}};canvas.setPointerCapture?.(e.pointerId);canvas.classList.add('dragging');schedule();return;}
  const target=geometry.rooms.find(r=>hitPolygon(p,r.pts));if(!target)return;planSelected=target.id;syncControls();
  drag={pointer:e.pointerId,p,room:'plan',origin:[...ROOMS[planSelected].origin],scale:geometry.scale,geometry:{scale:geometry.scale,ox:geometry.ox,oy:geometry.oy}};canvas.setPointerCapture?.(e.pointerId);canvas.classList.add('dragging');schedule();return;
 }
 const hit=geometry.hits.slice().reverse().find(o=>p[0]>=o.b.x0&&p[0]<=o.b.x1&&p[1]>=o.b.y0&&p[1]<=o.b.y1);
 if(geometry.rugHit&&hitPolygon(p,geometry.rugHit)&&(!hit||activePanel==='finish')){const r=ROOMS[view],st=states[view];drag={pointer:e.pointerId,p,room:view,kind:'rug',start:rugGeometry(r,st),scale:geometry.scale,elev:geometry.elev,yaw:geometry.yaw,sx:geometry.sx,sz:geometry.sz};canvas.setPointerCapture?.(e.pointerId);canvas.classList.add('dragging');finishSelection='rug';choosePanel('finish');syncControls();return;}
 if(!hit)return;selected=hit.id;choosePanel('furniture');syncControls();drag={pointer:e.pointerId,p,room:view};canvas.setPointerCapture?.(e.pointerId);canvas.classList.add('dragging');schedule();
});
canvas.addEventListener('pointermove',e=>{
 if(!drag||drag.pointer!==e.pointerId||view!==drag.room||!geometry)return;
 const p=xy(e);
 if(view==='plan'){if(drag.kind==='opening'){const h=drag.opening,b=drag.rect,horizontal=h.side==='top'||h.side==='bottom',fraction=horizontal?(p[0]-b.x0)/(b.x1-b.x0):(p[1]-b.y0)/(b.y1-b.y0),value=clamp(Math.round(fraction*20)/20,.15,.85);if(value===ROOMS[h.id][h.key])return;if(!drag.recorded){snapshotPlan();drag.recorded=true;}editOpening(h.id,h.key,value);return;}const r=ROOMS[planSelected],origin=[roundPlan(drag.origin[0]+(p[0]-drag.p[0])/drag.scale),roundPlan(drag.origin[1]+(p[1]-drag.p[1])/drag.scale)];if(locationAvailable(origin,roomSize(r),planSelected)){if(origin[0]===r.origin[0]&&origin[1]===r.origin[1])return;if(!drag.recorded){snapshotPlan();drag.recorded=true;}r.origin=origin;writePlanStatus('');syncControls();schedule();}else writePlanStatus('Помещения не должны пересекаться');return;}
 if(drag.kind==='rug'){const st=states[view],g=drag,dx=(p[0]-g.p[0])/g.scale,dy=(p[1]-g.p[1])/(g.scale*Math.sin(g.elev)),c=Math.cos(g.yaw),sn=Math.sin(g.yaw),[x,z,w,d]=g.start;st.rugX=clamp((x+(c*dx+sn*dy)/g.sx)/Math.max(.01,RW-w),0,1);st.rugZ=clamp((z+(-sn*dx+c*dy)/g.sz)/Math.max(.01,RD-d),0,1);$('rug-x').value=st.rugX*100;$('rug-z').value=st.rugZ*100;schedule();return;}
 const dx=(p[0]-drag.p[0])/geometry.scale,dy=(p[1]-drag.p[1])/(geometry.scale*Math.sin(geometry.elev)),c=Math.cos(geometry.yaw),s=Math.sin(geometry.yaw);
 const moved=moveObject(states,view,selected,(c*dx+s*dy)/geometry.sx,(-s*dx+c*dy)/geometry.sz);drag.p=p;if(!moved)showFurnitureStatus('Мебель упирается в стену или другой предмет.');schedule();
});
function endDrag(){const wasPlan=drag?.room==='plan',wasRoom=drag&&!wasPlan;drag=null;if(wasRoom)syncControls();canvas.classList.remove('dragging');if(wasPlan||wasRoom)schedule();}
canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);canvas.addEventListener('lostpointercapture',endDrag);
canvas.tabIndex=0;canvas.addEventListener('keydown',e=>{if(view==='plan'){const dirs={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowDown:[0,.25],ArrowUp:[0,-.25]};if(dirs[e.key]){e.preventDefault();movePlan(...dirs[e.key]);}return;}if(!ROOMS[view]||!selected)return;const dirs={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowDown:[0,.2],ArrowUp:[0,-.2]};if(e.key==='r'||e.key==='R'||e.key==='к'||e.key==='К'){e.preventDefault();rotateObject(states,view,selected,45);syncControls();schedule();}else if(dirs[e.key]){e.preventDefault();moveObject(states,view,selected,...dirs[e.key]);syncControls();schedule();}});
// A portable brief with actual renderings and selections; nothing is sent automatically.
const textureNames={linen:'Лён',boucle:'Букле',velvet:'Велюр',cotton:'Хлопок',wool:'Шерсть',leather:'Кожа',silk:'Шёлк',basket:'Рогожка'};
const tempNames={day:'Дневной',neutral:'Нейтральный',warm:'Тёплый'};
const wallSides={top:'сверху',bottom:'снизу',left:'слева',right:'справа',none:'нет'};
const titleOf=(values,id)=>values.find(x=>x.id===id)?.name||id;
const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function summarizeRoom(id,st){
 const objects=ROOMS[id].objects.filter(o=>objectIsVisible(st,o.id)).map(o=>{
   const eff=effectiveObject(id,st,o.id),angle=st.angles[eff.id]||0,variant=VARIANTS[o.type]?.find(v=>v[0]===st.variants[o.id])?.[1]||'Стандартный';
   const pos=footprint(st,eff),size=roomSize(ROOMS[id]);pos.cx*=size[0]/RW;pos.cz*=size[1]/RD;return {name:o.name,variant,color:titleOf(OBJECT_COLORS,st.colors[o.id])+(st.objectTextures[o.id]!=='auto'?' / '+textureNames[st.objectTextures[o.id]]:''),angle,position:pos};
 });
 return {id,name:ROOMS[id].name,size:roomSize(ROOMS[id]),origin:ROOMS[id].origin,door:ROOMS[id].door,doorAt:Math.round((ROOMS[id].doorAt??.5)*100),window:ROOMS[id].window,windowAt:Math.round((ROOMS[id].windowAt??.5)*100),wall:titleOf(WALLS,st.wall),floor:titleOf(FLOORS,st.floor),finish:titleOf(FINISHES,st.finish),fabric:titleOf(FABRICS,st.fabric),texture:textureNames[st.texture],light:tempNames[st.temperature]+' · '+st.light+'%',rug:ROOMS[id].rug?(st.rug?'есть':'нет'):'-',objects};
}
function makeBrief(all){
 return (building==='house'?'ЧАСТНЫЙ ДОМ':'КВАРТИРА')+' · '+totalArea().toFixed(1)+' м²\n\n'+Object.keys(ROOMS).map(id=>{
   const r=summarizeRoom(id,all[id]);
   return r.name.toUpperCase()+' · '+r.size.join(' × ')+' м; положение '+r.origin.join(' × ')+' м; дверь: '+(wallSides[r.door]||'-')+' ('+r.doorAt+'% стены); окно: '+(wallSides[r.window]||'-')+' ('+r.windowAt+'% стены)'+'\nСтены: '+r.wall+' / '+r.finish+'; пол: '+r.floor+'; текстиль: '+r.fabric+' / '+r.texture+'; свет: '+r.light+'; ковёр: '+r.rug+'.\nПредметы: '+(r.objects.map(o=>o.name+' ('+o.variant+', '+o.color+', поворот '+o.angle+'°, центр '+o.position.cx.toFixed(2)+' × '+o.position.cz.toFixed(2)+')').join('; ')||'Пустая комната')+'.';
 }).join('\n\n');
}
const saveDialog=$('studio-save-dialog'),saveStatus=$('studio-save-status'),previews=$('studio-save-previews');
let snapshot=null,brief='',reportHTML='';
function captureProject(){
 snapshot=JSON.parse(JSON.stringify(states));brief=makeBrief(snapshot);previews.replaceChildren();
 const renderCanvas=document.createElement('canvas');renderCanvas.width=1050;renderCanvas.height=700;const rctx=renderCanvas.getContext('2d');
 renderPlan(rctx,1050,700,snapshot,planSelected);const planImage=renderCanvas.toDataURL('image/png');const planFig=document.createElement('figure'),planImg=document.createElement('img'),planCap=document.createElement('figcaption');planImg.src=planImage;planImg.alt='План жилья';planCap.textContent='План жилья';planFig.append(planImg,planCap);previews.append(planFig);
 const records=Object.keys(ROOMS).map(id=>{
   renderModel(rctx,1050,700,id,snapshot);const url=renderCanvas.toDataURL('image/png'),r=summarizeRoom(id,snapshot[id]);
   const figure=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption');
   img.src=url;img.alt=r.name;cap.textContent=r.name;figure.append(img,cap);previews.append(figure);
   return {r,url};
 });
 const sections=records.map(({r,url})=>'<section><h2>'+escapeHTML(r.name)+'</h2><p>'+escapeHTML(r.size.join(' × ')+' м · '+(r.size[0]*r.size[1]).toFixed(1)+' м²')+'</p><img src="'+url+'" alt="'+escapeHTML(r.name)+'"><p><b>Стены:</b> '+escapeHTML(r.wall+' / '+r.finish)+' · <b>Пол:</b> '+escapeHTML(r.floor)+'<br><b>Текстиль:</b> '+escapeHTML(r.fabric+' / '+r.texture)+' · <b>Свет:</b> '+escapeHTML(r.light)+' · <b>Ковёр:</b> '+escapeHTML(r.rug)+'</p><table><thead><tr><th>Предмет</th><th>Вариант</th><th>Цвет</th><th>Поворот</th><th>Расположение (м, от угла)</th></tr></thead><tbody>'+r.objects.map(o=>'<tr><td>'+escapeHTML(o.name)+'</td><td>'+escapeHTML(o.variant)+'</td><td>'+escapeHTML(o.color)+'</td><td>'+o.angle+'°</td><td>'+o.position.cx.toFixed(2)+' × '+o.position.cz.toFixed(2)+'</td></tr>').join('')+'</tbody></table></section>').join('');
 reportHTML='<!doctype html><html lang="ru"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MARIA.K - концепция интерьера</title><style>body{font:15px/1.55 Arial,sans-serif;color:#382c24;background:#f8f2e9;margin:0 auto;padding:30px;max-width:1000px}h1,h2{font-family:Georgia,serif;font-weight:normal}h1{font-size:38px}h2{font-size:28px}section{border-top:1px solid #c9b19c;padding:20px 0;break-inside:avoid}img{width:100%;max-width:800px;border:1px solid #d6c7b8;border-radius:12px}table{width:100%;border-collapse:collapse;font-size:12px}td,th{padding:8px;text-align:left;border-bottom:1px solid #d9cabc}th{background:#e8d7c6}button{padding:10px 15px;border:1px solid #785943;background:#785943;color:white;border-radius:6px;cursor:pointer}@media print{button{display:none}body{background:white;padding:0}section{break-inside:auto}}</style><h1>MARIA.K · Концепция интерьера</h1><p>Сохранённая клиентом подборка. Схематические формы мебели и размеры предварительные; это отправная точка для обсуждения с дизайнером.</p><button onclick="window.print()">Распечатать / PDF</button>'+ '<h2>План '+(building==='house'?'дома':'квартиры')+' - '+totalArea().toFixed(1)+' м²</h2><img src="'+planImage+'" alt="План жилья">' +sections+'<p>Дизайнер: mariakohan13@gmail.com</p></html>';
}
$('studio-save').addEventListener('click',()=>{
 saveStatus.textContent='Подготовка проекта…';document.body.classList.add('modal-open');saveDialog.showModal();$('studio-save-close').focus({preventScroll:true});
 try{captureProject();saveStatus.textContent='Готово. Файл включает план и все помещения.';}
 catch(e){saveStatus.textContent='Не удалось подготовить изображения. Можно добавить текстовые настройки к заявке.';snapshot=JSON.parse(JSON.stringify(states));brief=makeBrief(snapshot);reportHTML='';}
});
$('studio-save-close').addEventListener('click',()=>saveDialog.close());
saveDialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');$('studio-save').focus({preventScroll:true});});
saveDialog.addEventListener('click',e=>{if(e.target===saveDialog)saveDialog.close();});
$('studio-download').addEventListener('click',()=>{
 if(!reportHTML){saveStatus.textContent='Визуальный файл не подготовлен. Попробуйте открыть сохранение снова.';return;}
 const blob=new Blob([reportHTML],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='MARIA_K_Концепция_интерьера.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 saveStatus.textContent='Файл подготовлен к скачиванию. Его можно открыть в браузере и отправить дизайнеру.';
});
$('studio-add-to-form').addEventListener('click',async()=>{
 if(!brief)return;window.mariaStudioBrief=brief;const attached=document.querySelector('#attached-studio'),desc=document.querySelector('#attached-studio-description'),field=document.querySelector('#client-message');
 if(attached){attached.hidden=false;desc.textContent='Планировка, материалы, свет и мебель всех помещений.';}
 if(field&&!field.value.trim())field.value='Хочу обсудить сохранённую концепцию интерьера.';
 saveDialog.close();if(document.fullscreenElement===root)try{await document.exitFullscreen();}catch{}if(root.classList.contains('studio-expanded'))document.querySelector('#studio-expand')?.click();document.querySelector('#application')?.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});
});
document.querySelector('#remove-studio-attachment')?.addEventListener('click',()=>{window.mariaStudioBrief='';document.querySelector('#attached-studio').hidden=true;});
if('ResizeObserver' in window)new ResizeObserver(schedule).observe(wrap);else window.addEventListener('resize',schedule);
viewEl.dataset.room=view;syncControls();schedule();
})();
