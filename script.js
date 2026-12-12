// The templates we have. The chosen one comes from the web address, like builder.html?template=dark
// To add a new template: 1) add its styles to style.css (start them with .portfolio.NAME)  2) add NAME to this list  3) add a card in templates.html
var templates = ["sidebar", "sunrise", "scrapbook", "terminal", "bold", "editorial"];

function getTemplate() {
  var chosen = new URLSearchParams(window.location.search).get("template");
  if (templates.indexOf(chosen) === -1) {
    return "";
  }
  return chosen;
}

// Show the photo the user picked
function showPhoto() {
  var file = document.getElementById("photo").files[0];
  var img = document.getElementById("p-photo");
  if (!file) {
    img.hidden = true;
    return;
  }
  var reader = new FileReader();
  reader.onload = function () {
    img.src = reader.result;
    img.hidden = false;
  };
  reader.readAsDataURL(file);
}

// Add one more section box (title + items) to the form
function addSection(title, text) {
  var box = document.createElement("div");
  box.className = "section-box";
  box.innerHTML =
    "<input type='text' class='sec-title' placeholder='Section title (for example: Sports)'>" +
    "<textarea class='sec-text' rows='3' placeholder='One item per line'></textarea>" +
    "<button type='button' class='remove' onclick='removeSection(this)'>Remove section</button>";
  box.querySelector(".sec-title").value = title;
  box.querySelector(".sec-text").value = text;
  document.getElementById("section-list").appendChild(box);
}

function removeSection(button) {
  button.parentNode.remove();
  update();
}

// Runs every time the user types in the form
function update() {

  // 1. Simple text fields
  var defaults = {
    name: "Your Name",
    tagline: "Your tagline",
    about: "Your short introduction will appear here."
  };
  var ids = ["name", "tagline", "about"];
  for (var i = 0; i < ids.length; i++) {
    var text = document.getElementById(ids[i]).value;
    if (text === "") {
      text = defaults[ids[i]];
    }
    document.getElementById("p-" + ids[i]).textContent = text;
  }

  // 2. Build every section the user added
  var output = document.getElementById("p-sections");
  output.innerHTML = "";
  var boxes = document.querySelectorAll(".section-box");

  for (var b = 0; b < boxes.length; b++) {
    var title = boxes[b].querySelector(".sec-title").value.trim();
    var lines = boxes[b].querySelector(".sec-text").value.split("\n");

    var heading = document.createElement("h3");
    heading.textContent = title;
    var items = document.createElement("div");
    items.className = "items";

    for (var l = 0; l < lines.length; l++) {
      var line = lines[l].trim();
      if (line !== "") {
        var parts = line.split(" - ");
        var item = document.createElement("div");
        item.className = "item";

        var strong = document.createElement("strong");
        strong.textContent = parts[0];
        item.appendChild(strong);

        if (parts.length > 1) {
          var small = document.createElement("span");
          small.textContent = parts[1];
          item.appendChild(small);
        }
        items.appendChild(item);
      }
    }

    // Only show the section if the user wrote something in it
    if (title !== "" || items.children.length > 0) {
      if (title === "") {
        heading.textContent = "Untitled";
      }
      output.appendChild(heading);
      output.appendChild(items);
    }
  }

  // 3. Contact details (shown only when filled)
  var email = document.getElementById("email").value;
  var link = document.getElementById("link").value;
  document.getElementById("p-email").textContent = email;
  document.getElementById("p-link").textContent = link;
  document.getElementById("p-contact").hidden = (email === "" && link === "");

  // 4. Menu bar name, first letter and the "Say Hello!" button
  var shownName = document.getElementById("p-name").textContent;
  document.getElementById("p-brand").textContent = shownName;
  document.getElementById("p-initial").textContent = shownName.charAt(0).toUpperCase();
  var button = document.getElementById("p-cta");
  button.hidden = (email === "");
  button.href = "mailto:" + email;
}

// When the page opens: apply the template, add two starting sections
document.getElementById("portfolio").className = "portfolio " + getTemplate();
addSection("Skills", "");
addSection("Projects", "");
update();
