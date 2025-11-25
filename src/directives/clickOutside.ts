import type { DirectiveBinding } from "vue";

interface ClickOutsideElement extends HTMLElement {
  _clickOutside?: (event: MouseEvent) => void;
}

export const clickOutside = {
  mounted(el: ClickOutsideElement, binding: DirectiveBinding) {
    el._clickOutside = (event: MouseEvent) => {
      // Vérifier si le clic est en dehors de l'élément
      if (!(el === event.target || el.contains(event.target as Node))) {
        // Appeler la fonction fournie
        binding.value(event);
      }
    };

    // Ajouter l'écouteur d'événements au document
    document.addEventListener("click", el._clickOutside);
  },

  unmounted(el: ClickOutsideElement) {
    // Nettoyer l'écouteur d'événements
    if (el._clickOutside) {
      document.removeEventListener("click", el._clickOutside);
      delete el._clickOutside;
    }
  },
};
