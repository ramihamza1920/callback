import { tab, element } from "./data/data.js";
import { searchElement } from "./services/searchElement.js";

searchElement(tab, element, (error, position) => {
  if (error) {
    console.log("Erreur :", error);
  } else {
    console.log("Element trouvé à la position :", position);
  }
});