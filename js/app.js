(() => {
  const dropdowns = [...document.querySelectorAll("[data-dropdown]")];
  function closeDropdowns(except = null) {
    dropdowns.forEach(field => {
      if (field === except) return;
      field.classList.remove("is-open");
      field.querySelector(".dropdown-trigger").setAttribute("aria-expanded", "false");
    });
  }
  dropdowns.forEach(field => {
    const trigger = field.querySelector(".dropdown-trigger");
    const valueLabel = field.querySelector(".dropdown-value");
    const hidden = field.querySelector('input[type="hidden"]');
    const options = [...field.querySelectorAll(".dropdown-menu button")];
    trigger.addEventListener("click", event => {
      event.stopPropagation();
      const open = !field.classList.contains("is-open");
      closeDropdowns(field);
      field.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    });
    options.forEach(option => option.addEventListener("click", () => {
      hidden.value = option.dataset.value;
      valueLabel.textContent = option.dataset.value;
      options.forEach(item => item.setAttribute("aria-selected", String(item === option)));
      field.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }));
    trigger.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        closeDropdowns(field);
        field.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        options[0].focus();
      }
    });
    options.forEach((option,index) => option.addEventListener("keydown", event => {
      if (event.key === "ArrowDown") { event.preventDefault(); options[(index+1)%options.length].focus(); }
      if (event.key === "ArrowUp") { event.preventDefault(); options[(index-1+options.length)%options.length].focus(); }
      if (event.key === "Escape") { field.classList.remove("is-open"); trigger.setAttribute("aria-expanded","false"); trigger.focus(); }
    }));
  });
  document.addEventListener("click", event => {
    if (!event.target.closest("[data-dropdown]")) closeDropdowns();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeDropdowns(); });

  const resultsPanel = document.getElementById("resultsPanel");
  const resultsText = document.getElementById("resultsText");
  function search(keyword, location, category, resultElement, label) {
    const query = keyword.trim();
    if (!query && !location && !category) {
      resultElement.textContent = "Enter a keyword or select a location/category to search.";
      return;
    }
    resultElement.textContent = `${label} search submitted.`;
    const parts = [];
    if (query) parts.push(`Keyword: “${query}”`);
    if (location) parts.push(`Location: ${location}`);
    if (category) parts.push(`Category: ${category}`);
    resultsText.textContent = parts.join("  ·  ");
    resultsPanel.hidden = false;
  }
  document.getElementById("basicForm").addEventListener("submit", event => {
    event.preventDefault();
    search(
      document.getElementById("basicKeyword").value,
      document.getElementById("basicLocation").value,
      document.getElementById("basicCategory").value,
      document.getElementById("basicResult"), "Basic"
    );
  });
  document.getElementById("premiumForm").addEventListener("submit", event => {
    event.preventDefault();
    search(
      document.getElementById("premiumKeyword").value,
      document.querySelector('[name="location"]').value,
      document.querySelector('[name="category"]').value,
      document.getElementById("premiumResult"), "Premium"
    );
  });
  document.getElementById("clearResults").addEventListener("click", () => {
    resultsPanel.hidden = true;
    resultsText.textContent = "";
    document.getElementById("basicResult").textContent = "";
    document.getElementById("premiumResult").textContent = "";
  });
})();