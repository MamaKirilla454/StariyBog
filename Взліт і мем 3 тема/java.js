const scenes=[
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Так, вмикаю стрім... Чат, мене чути? Картинка є? Нормально, нормально. Всім привіт, хто зайшов, влаштовуйтесь.",
Audio:"[Старый бог ]Так, ......тесь..mp3",
pic:"37e673d8-cc1a-4374-9400-c6574aef8ace.png",next:1
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Ого, перший же донат, а я навіть привітатися нормально не встиг. Чувак, зачекай, зараз прочитаю.",
Audio:"[Старый бог ]Ого, ......итаю..mp3",
pic:"image-removebg-preview (2).png",
donate:{user:"Viewer123",amount:"5 $",text:"Покажи біцуху, Старий Бог!",img:"donate1.png"},next:2
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Та ну... реально, кожен стрім із цього починається. Ну добре, давай, один раз. Ось. Старий Бог. Все, досить, я не безкоштовний.",
Audio:"[Старый бог ]Та ну......вний..mp3",
pic:"0563c29f-c2d9-4abb-9a03-459a56d6789a-removebg-preview.png",flex:true,next:3
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Я досі не розумію, як це взагалі злетіло. Звичайний стрім, звичайні біцухи, нічого особливого. А потім бац — і я мем.",
Audio:"[Старый бог ]Я дос...... мем..mp3",
pic:"image-removebg-preview (1).png",next:4
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Пам'ятаю, Spirit виграли PGL Wallachia, і Ларл просто в інтерв'ю показав біцепс і сказав: «Старий Бог». Все. Прокидаюсь, а в мене телефон горить.",
Audio:"[Старый бог ]Пам'я......рить..mp3",
pic:"325d4acf-cf0f-4051-9d81-93f79da57d71.png",next:5
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Читаю чат. Тут пишуть, що Ларл біцуху показав. Чат, я бачив, бачив! Ви мені це вже разів двадцять скинули.",
Audio:"[Старый бог ]Читаю......нули..mp3",
pic:"96ecbf36-f410-4e81-a2d1-f9eb9d981d7f.png",
donate:{user:"Spirit_Fan",amount:"10 $",text:"Ларл показав біцуху, ти бачив?! СТАРИЙ БОГ!",img:"image-removebg-preview (8).png"},next:6
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"А потім вони всі почали це повторювати. Корбен, Міпошка, усі підряд. Навіть у своїх влогах. Нормально, нормально, хлопці, я не проти.",
Audio:"[Старый бог ]А пот......роти..mp3",
pic:"2ccde0ea-85ac-40ca-964d-02e5160c3a4e.png",next:7
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"А в мене в чаті з першої хвилини одне й те саме. «СТАРИЙ БОГ», «СТАРИЙ БОГ», і так весь стрім. Я вас люблю, але модери вже втомилися, реально.",
Audio:"[Старый бог ]А в м......льно..mp3",
pic:"1d30e154-6ce4-4e11-a613-1bd14aef44e7.png",next:8
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"А в тіктоку що робиться! Чувак, люди показують біцепс і волають моє прізвисько. Я не знаю, сміятися мені чи нік міняти.",
Audio:"[Старый бог ]А в т......няти..mp3",
pic:"f7d34add-c121-4322-a022-5c361715dcf6.png",
donate:{user:"TikTok_Kid",amount:"3 $",text:"Мамо, я теж Старий Бог!",img:"163b2bd4-1838-42d8-8540-1b01fc16960a.png"},next:9
},
{
stream:true,character:"oldgod",speaker:"Старий Бог",
text:"Добре. Це вже не просто мем, це якийсь символ Доти. А я просто стример. Давайте гру шукати, чат. Погнали.",
Audio:"[Старый бог ]Добре......нали..mp3",
pic:"image-removebg-preview (9).png",next:1
}
];

const STREAM_IMG="image-removebg-preview.png";
const STREAM_BG="Gemini_Generated_Image_jy8k48jy8k48jy8k.jpg";
let currentScene=0,isStarted=false;

const dialogue=document.getElementById("dialogue");
const speaker=document.getElementById("speaker");
const text=document.getElementById("text");
const choices=document.getElementById("choices");
const voice=document.getElementById("voice");

function startGame(){
document.getElementById("start").style.display="none";
isStarted=true;
showScene(0);
}

function showDonate(d){
const box=document.getElementById("donate");
box.classList.remove("show");
if(!d)return;
const img=document.getElementById("donateImg");
img.style.display=d.img?"block":"none";
if(d.img)img.src=d.img;
const title=document.getElementById("donateTitle");
title.innerHTML="";
const u=document.createElement("b");
u.textContent=d.user;
const a=document.createElement("span");
a.textContent=d.amount;
title.append(u," задонатив ",a,"!");
document.getElementById("donateText").textContent=d.text||"";
setTimeout(()=>box.classList.add("show"),200);
}

function showScene(index){
currentScene=index;
const scene=scenes[index];

voice.pause();
voice.currentTime=0;
voice.removeAttribute("src");
voice.load();

if(scene.Audio){
voice.src=scene.Audio;
voice.play().catch(error=>console.log("Звук не воспроизведён:",error));
}

choices.style.display="none";
choices.innerHTML="";

const topson=document.getElementById("topson");
const game=document.getElementById("game");
const bg=document.getElementById("background");

if(!topson.dataset.orig)topson.dataset.orig=topson.getAttribute("src");

game.classList.toggle("stream",!!scene.stream);
bg.style.backgroundImage=scene.stream?`url("${STREAM_BG}"), url("background.png")`:"";

const fallback=scene.stream?STREAM_IMG:topson.dataset.orig;
topson.onerror=()=>{topson.onerror=null;topson.src=fallback};
topson.src=scene.stream?(scene.pic||STREAM_IMG):topson.dataset.orig;

showDonate(scene.donate);

const oldgod=document.getElementById("oldgod");
topson.classList.remove("show");
oldgod.classList.remove("show");
document.getElementById("name").style.opacity=0;

setTimeout(()=>{
const who=scene.stream?"topson":scene.character;
if(who==="topson")topson.classList.add("show");
if(who==="oldgod")oldgod.classList.add("show");
topson.classList.toggle("flexing",!!scene.flex);
if(scene.character==="none"){
topson.classList.remove("show");
oldgod.classList.remove("show");
}
},150);

speaker.textContent=scene.speaker;
text.textContent=scene.text;

dialogue.classList.remove("fade");
void dialogue.offsetWidth;
dialogue.classList.add("fade");

if(scene.choices){
dialogue.onclick=null;
choices.style.display="flex";
scene.choices.forEach(choice=>{
const button=document.createElement("button");
button.className="choice";
button.textContent=choice.text;
button.onclick=()=>showScene(choice.next);
choices.appendChild(button);
});
}else{
dialogue.onclick=()=>showScene(scene.next);
}
}

document.addEventListener("keydown",event=>{
if(event.code==="Space"&&isStarted&&!scenes[currentScene].choices){
event.preventDefault();
showScene(scenes[currentScene].next);
}
});
