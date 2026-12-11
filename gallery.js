const shots = [
  ["Wide view of the deck", "Two characters face each other on a ship’s deck at sunset."],
  ["The woman turns", "A woman turns toward the other character in warm evening light."],
  ["A quiet gesture", "The man raises a finger near his lips."],
  ["The reverse shot", "The camera cuts back to the woman near the rigging."],
  ["The man in close-up", "A close view of the man looking downward."],
  ["Back to the wide view", "The two characters reach toward each other beside the railing."]
];
const strip = document.querySelector(".strip");
const frame = document.querySelector("#frame");
const label = document.querySelector("#shot-label");
const counter = document.querySelector("#counter");
shots.forEach(([name, alt], index) => {
  const number = index + 1;
  const src = "shot-" + number + ".webp";
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Show shot " + number + " — " + name);
  button.setAttribute("aria-pressed", String(index === 0));
  const thumbnail = document.createElement("img");
  thumbnail.src = src;
  thumbnail.alt = "";
  button.append(thumbnail);
  button.addEventListener("click", () => {
    frame.src = src;
    frame.alt = alt;
    label.textContent = "Shot " + number + " · " + name;
    counter.textContent = String(number).padStart(2, "0") + " / 06";
    for (const item of strip.children) item.setAttribute("aria-pressed", String(item === button));
  });
  strip.append(button);
});
