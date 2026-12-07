const verbs = [
  ["ser", "to be", "Imperfect", ["era", "eras", "era", "éramos", "erais", "eran"]],
  ["llover", "to rain", "Imperfect", ["llovía", "llovías", "llovía", "llovíamos", "llovíais", "llovían"]],
  ["hacer", "to make / to do (hacer viento: to be windy)", "Imperfect", ["hacía", "hacías", "hacía", "hacíamos", "hacíais", "hacían"]],
  ["jugar", "to play", "Imperfect", ["jugaba", "jugabas", "jugaba", "jugábamos", "jugabais", "jugaban"]],
  ["comenzar", "to begin", "Preterite", ["comencé", "comenzaste", "comenzó", "comenzamos", "comenzasteis", "comenzaron"]],
  ["ir", "to go", "Imperfect", ["iba", "ibas", "iba", "íbamos", "ibais", "iban"]],
  ["parecer", "to seem", "Imperfect", ["parecía", "parecías", "parecía", "parecíamos", "parecíais", "parecían"]],
  ["parar", "to stop", "Preterite", ["paré", "paraste", "paró", "paramos", "parasteis", "pararon"]],
  ["dar", "to give (dar contra: to hit)", "Preterite", ["di", "diste", "dio", "dimos", "disteis", "dieron"]],
  ["tener", "to have (tener que: to have to)", "Preterite", ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"]],
  ["llegar", "to arrive / to reach", "Preterite", ["llegué", "llegaste", "llegó", "llegamos", "llegasteis", "llegaron"]],
  ["estar", "to be", "Imperfect", ["estaba", "estabas", "estaba", "estábamos", "estabais", "estaban"]],
];

const verbOrder = [0, 1, 2, 0, 3, 0, 0, 4, 5, 6, 7, 8, 9, 10, 11];
const reference = document.querySelector("#verbs");

verbOrder.forEach((verbIndex, index) => {
  const [infinitive, meaning, tense, forms] = verbs[verbIndex];
  const number = index + 1;
  const items = forms.map(form => `<li>${form}</li>`).join("");

  reference.insertAdjacentHTML("beforeend", `<section id="verb-${number}" aria-labelledby="heading-${number}">
    <h2 id="heading-${number}">${number}. <span lang="es">${infinitive}</span> <small>(${tense})</small></h2>
    <p>${meaning}</p>
    <ul class="forms" lang="es" role="list">${items}</ul>
  </section>`);
});
