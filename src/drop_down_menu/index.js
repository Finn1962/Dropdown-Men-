export function drop_down_menu(menuItems, triggerElementId) {
  //Container mit allen Menüpunkten wird erstelt

  const menuContainer = document.createElement("div");
  menuContainer.classList.add("drop_down_menu"); //Classe für spätere CSS anpassungen
  const list = document.createElement("ul");
  for (let i = 0; menuItems.length > i; i++) {
    const menuItem = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = menuItems[i].text;
    link.href = menuItems[i].href;
    menuItem.append(link);
    list.append(menuItem);
  }
  menuContainer.append(list);

  //Menücontainer wird an das trigger_element angehängt
  let isClicked = false;
  const trigger_element = document.getElementById(triggerElementId);
  trigger_element.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!isClicked) {
      trigger_element.after(menuContainer);
      isClicked = true;
    } else {
      menuContainer.remove();
      isClicked = false;
    }
  });

  let isHovered = false;
  menuContainer.addEventListener("mouseenter", () => {
    isHovered = true;
  });
  menuContainer.addEventListener("mouseleave", () => {
    isHovered = false;
  });
  document.addEventListener("click", () => {
    if (isClicked && !isHovered) {
      menuContainer.remove();
      isClicked = false;
    }
  });

  return {
    menuContainer,
  };
}
