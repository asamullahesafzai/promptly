const promptForm = document.querySelector('#promptForm');
const categoryInput = document.querySelector('#category');
const topicInput = document.querySelector('#topic');
const promptOutput = document.querySelector('#promptOutput');
const outputHeading = document.querySelector('#output-heading');
const copyButton = document.querySelector('#copyButton');
const formHint = document.querySelector('#formHint');
const outputStatus = document.querySelector('#outputStatus');
let currentPrompt = '';

function buildPrompt(category, topic) {
  const instructions = {
    Coding: 'Act as a senior software engineer. Recommend a practical approach, explain the key decisions, and include clean, maintainable code with brief comments where they add clarity.',
    Writing: 'Act as an experienced editor and writing coach. Develop a clear structure, a confident voice, and useful first-draft copy that is specific to the intended audience.',
    Art: 'Act as an art director and visual storyteller. Explore a distinct concept, describe the visual language in detail, and suggest thoughtful composition, color, and texture choices.'
  };
  return `${instructions[category]}\n\nCreate a focused, high-quality response about: ${topic}.\n\nStart by stating the core idea, then break the work into clear steps. Call out assumptions, offer one smart alternative, and finish with a concise next action.`;
}

function renderPrompt() {
  const category = categoryInput.value;
  const topic = topicInput.value.trim();
  if (!topic) {
    currentPrompt = '';
    outputHeading.textContent = 'Ready when you are.';
    promptOutput.innerHTML = '<span class="text-[#9aa39c]">Fill in your topic to create a structured prompt.</span>';
    outputStatus.textContent = 'Structured for better results';
    return;
  }
  currentPrompt = buildPrompt(category, topic);
  outputHeading.textContent = `${category} prompt, ready.`;
  promptOutput.textContent = currentPrompt;
  formHint.textContent = 'Prompt generated. Tweak the topic to explore a new angle.';
  outputStatus.textContent = `${category} structure applied`;
}

promptForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const topic = topicInput.value.trim();
  if (!topic) {
    topicInput.focus();
    formHint.textContent = 'Add a main topic to generate your prompt.';
    renderPrompt();
    return;
  }
  renderPrompt();
});

topicInput.addEventListener('input', () => {
  renderPrompt();
});

categoryInput.addEventListener('change', () => {
  if (topicInput.value.trim()) renderPrompt();
});

copyButton.addEventListener('click', async () => {
  if (!currentPrompt) {
    topicInput.focus();
    formHint.textContent = 'Generate a prompt before copying it.';
    return;
  }
  try {
    await navigator.clipboard.writeText(currentPrompt);
    copyButton.innerHTML = '&#10003; <span>Copied</span>';
    copyButton.classList.add('copied');
    formHint.textContent = 'Copied to your clipboard.';
    setTimeout(() => {
      copyButton.innerHTML = '&#128203; <span>Copy</span>';
      copyButton.classList.remove('copied');
    }, 2200);
  } catch {
    formHint.textContent = 'Copy was blocked. Select the prompt and copy it manually.';
  }
});
