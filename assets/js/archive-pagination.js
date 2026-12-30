(() => {
  const archive = document.querySelector("[data-comic-archive]");
  if (!archive) return;

  const list = archive.querySelector(".archive-list");
  const pagination = archive.querySelector("[data-archive-pagination]");
  if (!list || !pagination) return;

  const comics = Array.from(list.querySelectorAll(".archive-item"));
  const perPage = Number(archive.dataset.pageSize) || 10;
  const totalPages = Math.ceil(comics.length / perPage);
  if (totalPages < 2) return;

  const getPage = () => {
    const requestedPage = Number(new URLSearchParams(window.location.search).get("page"));
    if (!Number.isInteger(requestedPage) || requestedPage < 1) return 1;
    return Math.min(requestedPage, totalPages);
  };

  let currentPage = getPage();

  const pageUrl = (page) => {
    const url = new URL(window.location.href);
    if (page === 1) {
      url.searchParams.delete("page");
    } else {
      url.searchParams.set("page", String(page));
    }
    return `${url.pathname}${url.search}${url.hash}`;
  };

  const makeControl = (label, page, className) => {
    if (page < 1 || page > totalPages) {
      const disabled = document.createElement("span");
      disabled.className = `${className} is-disabled`;
      disabled.setAttribute("aria-disabled", "true");
      disabled.textContent = label;
      return disabled;
    }

    const link = document.createElement("a");
    link.className = className;
    link.href = pageUrl(page);
    link.dataset.archivePage = String(page);
    link.textContent = label;
    return link;
  };

  const render = (focusCurrentPage = false) => {
    const firstComic = (currentPage - 1) * perPage;
    comics.forEach((comic, index) => {
      comic.hidden = index < firstComic || index >= firstComic + perPage;
    });

    pagination.replaceChildren();
    pagination.append(makeControl("Previous", currentPage - 1, "archive-pagination-link"));

    const pageNumbers = document.createElement("div");
    pageNumbers.className = "archive-pagination-pages";
    pageNumbers.setAttribute("aria-label", "Page number");

    for (let page = 1; page <= totalPages; page += 1) {
      if (page === currentPage) {
        const current = document.createElement("span");
        current.className = "archive-page-number is-current";
        current.setAttribute("aria-current", "page");
        current.tabIndex = -1;
        current.textContent = String(page);
        pageNumbers.append(current);
      } else {
        pageNumbers.append(makeControl(String(page), page, "archive-page-number"));
      }
    }

    pagination.append(pageNumbers);
    pagination.append(makeControl("Next", currentPage + 1, "archive-pagination-link"));

    const status = document.createElement("span");
    status.className = "archive-pagination-status";
    status.setAttribute("aria-live", "polite");
    status.textContent = `Page ${currentPage} of ${totalPages}`;
    pagination.append(status);
    pagination.hidden = false;

    if (focusCurrentPage) pagination.querySelector('[aria-current="page"]').focus();
  };

  pagination.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-archive-page]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    currentPage = Number(link.dataset.archivePage);
    window.history.pushState({ archivePage: currentPage }, "", link.href);
    render(true);
    list.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  });

  window.addEventListener("popstate", () => {
    currentPage = getPage();
    render();
  });

  render();
})();
