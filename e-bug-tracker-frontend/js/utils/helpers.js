export function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

export function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

export function createElement(tagName, classNames = []) {
  const element = document.createElement(tagName);
  if (classNames.length > 0) element.classList.add(...classNames);
  return element;
}

export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString();
}
