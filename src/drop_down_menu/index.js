export function drop_down_menu(menu_items, trigger_element_id) {
  const menu_container = document.createElement("div");
  menu_container.classList.add("drop_down_menu");
  const list = document.createElement("ul");
  for (let i = 0; menu_items.length > i; i++) {
    const menu_item = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = menu_items[i].text;
    link.href = menu_items[i].href;
    menu_item.append(link);
    list.append(menu_item);
  }
  menu_container.append(list);

  let clicked = false;
  document.getElementById(trigger_element_id).addEventListener("click", () => {
    const trigger_element = document.getElementById(trigger_element_id);
    if (!clicked) {
      trigger_element.after(menu_container);
      clicked = true;
    } else {
      trigger_element.nextElementSibling.remove();
      clicked = false;
    }
  });
}
