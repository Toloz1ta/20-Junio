const data =[
  {
    name: "Dios Dado",
    img: "./img/Diosdado.jpg",
    desc:"Diosdado Cabello Rondón es una de las figuras más poderosas, influyentes y temidas de la política venezolana. Militar retirado, ingeniero y político radical, es considerado el principal pilar del chavismo. A lo largo de los años, ha fungido como vicepresidente del gobernante Partido Socialista Unido de Venezuela (PSUV) y ministro de Relaciones Interiores, Justicia y Paz.",
    reward:"25 MDS",
    tags:["Militar","Politico","Ingeniero"]
  },
  {
    name:"Vladimir Padrino",
    img:"./img/vladimir.jpg",
    desc:"Vladimir Padrino López es un militar y político venezolano, General en Jefe del Ejército Bolivariano. Conocido por haber sido el pilar de la lealtad militar del chavismo, se desempeñó como Ministro del Poder Popular para la Defensa de Venezuela desde 2014 hasta marzo de 2026.",
    reward:"15 MDS",
    tags:["Militar","Politico","General"]
  },
  {
    name:"El Mencho",
    img:"./img/elmencho.jpg",
    desc:"Nemesio Rubén Oseguera Cervantes, alias El Mencho (1966-2026), fue el fundador y líder máximo del Cártel Jalisco Nueva Generación (CJNG), consolidándose como uno de los narcotraficantes más poderosos y violentos del mundo. Fue abatido por el Ejército mexicano el 22 de febrero de 2026 en Tapalpa, Jalisco.",
    reward:"15 MDS",
    tags: ["Lider del Cartel","Narcotraficante", "Violento"]
  },
  {
    name:"Fausto",
    img:"./img/Fausto.jpg",
    desc:"Fausto Isidro Meza Flores, ampliamente conocido como El Chapo Isidro, es un notorio narcotraficante mexicano nacido en 1982. Originario de Sinaloa, es el líder de la Organización Criminal Transnacional Meza Flores (también conocida como el Cártel de Guasave) y facción de Los Mazatlecos.",
    reward:"5 MDS",
    tags:["Narcotraficante","El chapo"]
  },
  {
    name:"Ivan",
    img:"./img/ivan.jpg",
    desc:"Iván Archivaldo Guzmán Salazar (nacido el 15 de agosto de 1983) es un narcotraficante mexicano y actual líder de Los Chapitos, la facción más poderosa del Cártel de Sinaloa. Hijo de Joaquín El Chapo Guzmán, el gobierno de Estados Unidos lo considera el principal exportador de fentanilo hacia dicho país, ofreciendo una recompensa de 10 millones de dólares por su captura.",
    reward:"10 MDS",
    tags:["Narcotraficante","Mexicano", "Rey del Fentanilo"]
  }
];

let index = 0;

const img = document.getElementById("img");
const name = document.getElementById("name");
const desc = document.getElementById("desc");
const reward = document.getElementById("reward");
const tags = document.getElementById("tags");
const counter = document.getElementById("counter");

function render() {

  const item = data[index];

  img.src = item.img;
  img.alt = item.name;

  img.onerror = () => {
      img.src = "https://placehold.co/500x700?text=Imagen+No+Disponible";
  };

  name.textContent = item.name;
  desc.textContent = item.desc;
  reward.textContent = `Recompensa: ${item.reward}`;

  tags.innerHTML = "";

  item.tags.forEach(tag => {

      const span = document.createElement("span");

      span.classList.add("tag");
      span.textContent = tag;

      tags.appendChild(span);

  });

  counter.textContent = `${index + 1} / ${data.length}`;
}

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % data.length;
  render();
});

document.getElementById("prev").addEventListener("click", () => {
  index = (index - 1 + data.length) % data.length;
  render();
});

render();