import "./drop_down_menu/styles.css";
import { drop_down_menu } from "./drop_down_menu/index.js";

//Dropdownmenüs werden erstellt
addEventListener("DOMContentLoaded", () => {
  const menu = drop_down_menu(
    [
      {
        text: "google",
        href: "https://www.google.com/",
      },
      {
        text: "google",
        href: "https://www.google.com/",
      },
      {
        text: "google",
        href: "https://www.google.com/",
      },
    ],
    "menu_one" //ID von Triggerelement
  );
});
