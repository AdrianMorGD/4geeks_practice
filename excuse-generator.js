
const persons = ["Link", "Mario", "Samus", "Zelda"];
const pastActions = ["ate", "dropped", "took", "hid", "lost"];
const situations = ["my homework", "the keys", "the map", "the lunch", "the controller"];
const moments = ["yesterday", "this morning", "last night", "just now", "earlier today"];

function getRandomItem(items) {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

function generateExcuse() {
  const person = getRandomItem(persons);
  const action = getRandomItem(pastActions);
  const situation = getRandomItem(situations);
  const moment = getRandomItem(moments);

  return `${person} ${action} ${situation} ${moment}.`;
}

const excuse = generateExcuse();
console.log(excuse);