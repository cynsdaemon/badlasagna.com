(() => {
  const dayMilliseconds = 24 * 60 * 60 * 1000;

  document.querySelectorAll("[data-challenge-calendar]").forEach((calendar) => {
    const year = Number(calendar.dataset.year);
    const grid = calendar.querySelector(".challenge-calendar-grid");
    const months = calendar.querySelector(".challenge-calendar-months");

    if (!Number.isInteger(year) || !grid || !months) return;

    const yearStart = Date.UTC(year, 0, 1);
    const yearEnd = Date.UTC(year + 1, 0, 1);
    const startWeekday = new Date(yearStart).getUTCDay();
    const numberOfDays = (yearEnd - yearStart) / dayMilliseconds;
    const weeks = Math.ceil((startWeekday + numberOfDays) / 7);
    const publicationCounts = new Map();

    calendar.querySelectorAll(".challenge-calendar-dates [data-date]").forEach((entry) => {
      const date = entry.dataset.date;
      if (date) publicationCounts.set(date, (publicationCounts.get(date) || 0) + 1);
    });

    months.style.gridTemplateColumns = `repeat(${weeks}, 12px)`;
    grid.style.gridTemplateColumns = `repeat(${weeks}, 12px)`;

    for (let month = 0; month < 12; month += 1) {
      const label = document.createElement("span");
      const firstOfMonth = Date.UTC(year, month, 1);
      const dayOffset = (firstOfMonth - yearStart) / dayMilliseconds;
      const weekColumn = Math.floor((startWeekday + dayOffset) / 7) + 1;

      label.textContent = new Date(firstOfMonth).toLocaleString("en", {
        month: "short",
        timeZone: "UTC",
      });
      label.style.gridColumnStart = weekColumn;
      months.append(label);
    }

    let publishedDayCount = 0;
    let publishedComicCount = 0;

    for (let slot = 0; slot < weeks * 7; slot += 1) {
      const dayIndex = slot - startWeekday;
      const cell = document.createElement("span");
      cell.className = "challenge-calendar-day";
      cell.setAttribute("aria-hidden", "true");

      if (dayIndex >= 0 && dayIndex < numberOfDays) {
        const date = new Date(yearStart + dayIndex * dayMilliseconds);
        const dateKey = date.toISOString().slice(0, 10);
        const count = publicationCounts.get(dateKey) || 0;
        const label = date.toLocaleDateString("en", {
          month: "long",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        });

        cell.title = `${label}: ${count} ${count === 1 ? "comic" : "comics"} published`;
        if (count > 0) {
          cell.classList.add("is-published");
          publishedDayCount += 1;
          publishedComicCount += count;
        }
      }

      grid.append(cell);
    }

    calendar.setAttribute(
      "aria-label",
      `${year} comic publishing calendar. ${publishedComicCount} comics published across ${publishedDayCount} days.`,
    );
  });
})();