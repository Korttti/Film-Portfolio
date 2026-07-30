const FADE_MS = 500;
const INTERVAL_MS = 2000;

/**
 * Cycles the text content of `element` through `words`, fading out and
 * back in between each change. Used for the "bonjour! / hello! / ..."
 * and "merci beaucoup! / thank you! / ..." greetings.
 */
function cycleWords(element, words) {
  let index = 0;

  setInterval(() => {
    element.classList.add("opacity-0");

    setTimeout(() => {
      index = (index + 1) % words.length;
      element.textContent = words[index];
      element.classList.remove("opacity-0");
    }, FADE_MS);
  }, INTERVAL_MS);
}

const HELLO_WORDS = [
  "bonjour!", "hello!", "kumusta!", "こんにちは!", "안녕하세요!", "你好!",
  "¡hola!", "ciao!", "hallo!", "halo!", "olá!", "नमस्ते!", "مرحباً!", "jambo!", "привет!",
];

const THANK_YOU_WORDS = [
  "merci beaucoup!", "thank you!", "salamat!", "ありがとう!", "감사합니다!", "谢谢!",
  "gracias!", "grazie!", "danke!", "terima kasih!", "obrigado!", "dhanyavaad!",
  "شكراً!", "asante!", "cпасибо!",
];

export function initTextCycles() {
  const helloText = document.getElementById("hello-text");
  if (helloText) cycleWords(helloText, HELLO_WORDS);

  const thankYouText = document.getElementById("thank-you-text");
  if (thankYouText) cycleWords(thankYouText, THANK_YOU_WORDS);
}
