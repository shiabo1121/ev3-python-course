let current: SpeechSynthesisUtterance | undefined;

export function isReading(utterance: SpeechSynthesisUtterance | undefined) {
  return current !== undefined && current === utterance;
}

export function startReading(utterance: SpeechSynthesisUtterance) {
  current = utterance;
  window.speechSynthesis.speak(utterance);
}

export function finishReading() {
  current = undefined;
}

export function stopReading() {
  if (!current) return;
  current = undefined;
  window.speechSynthesis.cancel();
  window.dispatchEvent(new Event("course-reading-stopped"));
}
