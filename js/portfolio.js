const PortfolioUI = (() => {
  const projectNode = fsGetNode(["home", HOME_NAME, "projects"]);
  const projectTech = {
    Termanshi: ["HTML", "CSS", "JavaScript", "WebGL"],
    mx3ro: ["Go", "Lipgloss", "Termenv"],
    Port0000: ["Go", "TCP/IP", "RFCOMM"],
    SELENE: ["ESP32", "C/C++", "Embedded DSP", "Bare-metal firmware"],
    SIMx1: ["C++17", "Digital logic", "CMake", "GoogleTest"],
    SPIDY: ["Go", "Concurrency", "HTTP", "Networking"],
    "Janta AI / Legal RAG": ["Python", "InLegalBERT", "FAISS", "LangChain"],
    "IGDTUW 3D Map": ["Blender", "Three.js", "WebGL", "3D asset pipeline"],
    "FinFET SEM Drift Localization": ["PyTorch", "Computer vision", "Synthetic SEM", "Localization"],
  };
  const artifacts = {
    Termanshi: [
      { src: "images/demo.png", label: "Terminal interaction" },
      { src: "images/format.png", label: "Terminal diagnostics" },
      { src: "images/login.png", label: "Login screen" },
      { src: "images/cursordisplay.jpeg", label: "Terminal cursor" },
      { src: "images/nano.png", label: "Terminal editor" },
    ],
  };
  const artworks = [
    { src: "images/artworksbyme/CID_funartposter.webp", label: "CID fan art", kind: "ARTWORK" },
    { src: "images/artworksbyme/angrypup.webp", label: "Angry pup", kind: "ARTWORK" },
    { src: "images/artworksbyme/blockart_unfinished_Anatomylesson.webp", label: "Anatomy lesson", kind: "ARTWORK" },
    { src: "images/artworksbyme/eminem_potrait_lineart.webp", label: "Eminem portrait", kind: "ARTWORK" },
    { src: "images/artworksbyme/final_preview.webp", label: "Final preview", kind: "ARTWORK" },
    { src: "images/artworksbyme/foofighters_jjba.webp", label: "Foo Fighters / JoJo", kind: "ARTWORK" },
    { src: "images/artworksbyme/invincible.webp", label: "Invincible", kind: "ARTWORK" },
    { src: "images/artworksbyme/randoms_drafts/anatomy_perspective_learning.webp", label: "Anatomy perspective", kind: "DRAFT" },
    { src: "images/artworksbyme/randoms_drafts/canvas_practice1png.webp", label: "Canvas practice", kind: "DRAFT" },
    { src: "images/artworksbyme/randoms_drafts/fatdog_random.webp", label: "Fat dog", kind: "DRAFT" },
    { src: "images/artworksbyme/randoms_drafts/gatto1.webp", label: "Gatto", kind: "DRAFT" },
    { src: "images/artworksbyme/randoms_drafts/lineart_duck.webp", label: "Duck line art", kind: "DRAFT" },
    { src: "images/artworksbyme/randoms_drafts/rabbit_lineartillustration.webp", label: "Rabbit line art", kind: "DRAFT" },
    { src: "images/artworksbyme/randoms_drafts/randomss_unabletoretractsomeoriginalduetooschange.webp", label: "Untitled study", kind: "DRAFT" },
  ];
  const projects = projectNode && projectNode.type === "dir"
    ? Object.entries(projectNode.children).map(([name, node]) => ({
      name,
      description: (node.content || "").trim(),
      repository: node.url,
      technologies: projectTech[name] || [],
      status: "Not specified",
      artifacts: artifacts[name] || [],
    }))
    : [];
  const contributions = [
    {
      organization: "Layer5",
      repository: "layer5",
      repositoryUrl: "https://github.com/layer5io/layer5",
      title: "docs: added BBChart component documentation #7983",
      number: 7988,
      url: "https://github.com/layer5io/layer5/pull/7988",
      related: [{ label: "Issue #7983", url: "https://github.com/layer5io/layer5/issues/7983" }],
      date: "2026-08-21",
      status: "Open",
      summary: "Added BBChart to the centralized Sistent component documentation, with overview, usage guidance, and examples for line, bar, area, gauge, and donut charts.",
      technologies: ["Sistent", "MDX", "BBChart", "ThemeWrapper", "CodeBlock"],
      details: "Documentation is under src/collections/sistent/components/bb-chart/. The PR is still open; the linked issue is #7983.",
    },
    {
      organization: "Arduino",
      repository: "arduino-app-cli",
      repositoryUrl: "https://github.com/arduino/arduino-app-cli",
      title: "feat(cli): add 'app ps' command to show live app status",
      number: 612,
      url: "https://github.com/arduino/arduino-app-cli/pull/612",
      related: [{ label: "Issue #586", url: "https://github.com/arduino/arduino-app-cli/issues/586" }],
      date: "2026-08-31",
      status: "Merged",
      summary: "Added app ps to list initialized apps by live status, with a default status filter and --all/-a support for stopped apps; output is tabular.",
      technologies: ["Go", "CLI", "Status filtering", "Tabular output"],
      details: "The default view includes starting, running, stopping, and failed apps. --all/-a also includes stopped apps; uninitialized apps stay excluded.",
    },
    {
      organization: "Arduino",
      repository: "arduino-app-cli",
      repositoryUrl: "https://github.com/arduino/arduino-app-cli",
      title: "Refactor(cli): make 'app list' a pure catalog view",
      number: 613,
      url: "https://github.com/arduino/arduino-app-cli/pull/613",
      related: [{ label: "Issue #586", url: "https://github.com/arduino/arduino-app-cli/issues/586" }],
      date: "2026-09-01",
      status: "Merged",
      summary: "Separated catalog browsing from live status: app list now shows user apps, examples, or both, and uses a DESCRIPTION column instead of ICON, STATUS, and EXAMPLE.",
      technologies: ["Go", "CLI", "Catalog filtering", "Table output"],
      details: "The --examples flag selects example apps, while --all/-a includes both user and example apps. Live status is handled by the separate app ps command from PR #612.",
    },
    {
      organization: "KanaDojo",
      repository: "kana-dojo",
      repositoryUrl: "https://github.com/lingdojo/kana-dojo",
      title: "content: add new grammar point",
      number: 30410,
      url: "https://github.com/lingdojo/kana-dojo/pull/30410",
      related: [{ label: "Issue #30403", url: "https://github.com/lingdojo/kana-dojo/issues/30403" }],
      date: "2026-09-14",
      status: "Merged",
      summary: "Added the Japanese volitional grammar point 〜おう/〜よう to the community grammar content, explaining its use for “let’s” and “I will.”",
      technologies: ["Japanese grammar", "JSON content"],
      details: "The PR description identifies this as a content-only update in community/content/japanese-grammar.json. GitHub reports it merged on September 14, 2026.",
    },
  ];

  const root = document.documentElement;
  const portfolio = document.getElementById("portfolio-view");
  const terminal = document.getElementById("terminal-pane");
  const content = document.getElementById("portfolio-content");
  let currentView = "home";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function externalLink(label, href, className = "text-link") {
    if (!href) return null;
    const link = element("a", className, label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function appendLinkedText(parent, value) {
    const text = String(value || "");
    const matcher = /https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
    let cursor = 0;
    for (const match of text.matchAll(matcher)) {
      const start = match.index;
      let candidate = match[0];
      let trailing = "";
      while (/[.,;!?)\]}]$/.test(candidate)) {
        trailing = candidate.slice(-1) + trailing;
        candidate = candidate.slice(0, -1);
      }
      if (start > cursor) parent.append(document.createTextNode(text.slice(cursor, start)));
      const href = candidate.includes("@") && !candidate.startsWith("http") ? `mailto:${candidate}` : candidate;
      parent.append(externalLink(candidate, href, "text-link"));
      if (trailing) parent.append(document.createTextNode(trailing));
      cursor = start + match[0].length;
    }
    if (cursor < text.length) parent.append(document.createTextNode(text.slice(cursor)));
  }

  function addTechList(parent, tech) {
    const list = element("ul", "tech-list");
    list.setAttribute("aria-label", "Technologies");
    tech.forEach((name) => list.append(element("li", "tech-tag", name)));
    if (!tech.length) list.append(element("li", "tech-tag", "Not listed"));
    parent.append(list);
  }

  function windowTitle(label) {
    return element("div", "window-titlebar", label);
  }

  function windowBody() {
    return element("div", "window-body");
  }

  function projectCard(project) {
    const card = element("article", "project-card content-window");
    card.dataset.project = project.name;
    const open = element("a", "project-open window-titlebar", project.name);
    open.href = `#project/${encodeURIComponent(project.name)}`;
    open.dataset.project = project.name;
    open.setAttribute("aria-label", `Open ${project.name} details`);
    card.append(open);
    const body = windowBody();
    body.append(element("p", "project-index", `PROJECT / ${String(projects.indexOf(project) + 1).padStart(2, "0")}`));
    body.append(element("p", "project-summary", project.description || "No description provided."));
    addTechList(body, project.technologies);
    const footer = element("div", "project-card-footer");
    footer.append(element("span", "project-status", `STATUS / ${project.status}`));
    const repo = externalLink("Repository ↗", project.repository, "text-link repo-link");
    if (repo) footer.append(repo);
    body.append(footer);
    card.append(body);
    return card;
  }

  function projectGrid() {
    const grid = element("div", "project-grid");
    projects.forEach((project) => grid.append(projectCard(project)));
    if (!projects.length) grid.append(element("p", "empty-state", "No projects are listed in the portfolio filesystem."));
    return grid;
  }

  function artworkCard(artwork, eager = false) {
    const card = element("figure", "artwork-card content-window");
    const link = element("a", "artwork-image-link");
    link.href = artwork.src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = `Open ${artwork.label} at full size`;
    link.setAttribute("aria-label", `Open ${artwork.label} at full size`);
    const image = element("img", "artwork-image");
    image.src = artwork.src;
    image.alt = artwork.label;
    image.loading = eager ? "eager" : "lazy";
    image.decoding = "async";
    link.append(image);
    const caption = element("figcaption", "artwork-caption");
    caption.append(element("span", "artwork-label", artwork.label));
    caption.append(element("span", "artwork-kind", artwork.kind));
    card.append(link, caption);
    return card;
  }

  function artworkGrid() {
    const grid = element("div", "artwork-grid");
    artworks.forEach((artwork) => grid.append(artworkCard(artwork)));
    return grid;
  }

  function artworkCarousel() {
    const viewport = element("div", "artwork-carousel");
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Featured artwork");
    const track = element("div", "artwork-carousel-track");
    const firstGroup = element("div", "artwork-carousel-group");
    artworks.forEach((artwork) => firstGroup.append(artworkCard(artwork, true)));
    const secondGroup = firstGroup.cloneNode(true);
    secondGroup.setAttribute("aria-hidden", "true");
    secondGroup.inert = true;
    track.append(firstGroup, secondGroup);
    viewport.append(track);
    return viewport;
  }

  function sectionHeader(kicker, title, description) {
    const header = element("header", "section-heading");
    header.append(element("p", "section-kicker", kicker), element("h1", "", title));
    if (description) header.append(element("p", "section-description", description));
    return header;
  }

  function renderHome() {
    const section = element("section", "portfolio-section home-section");
    const welcome = element("section", "content-window welcome-strip");
    welcome.append(windowTitle("WELCOME / PORTFOLIO"));
    const intro = windowBody();
    const about = fsGetNode(["home", HOME_NAME, "about.txt"]);
    intro.append(
      element("p", "section-kicker", "TERManshi / PORTFOLIO"),
      element("h1", "home-title", "Priyanshi Roy"),
      element("p", "welcome-copy", (about && about.content.split("\n")[0]) || "Software and hardware projects."),
    );
    const prompt = element("p", "format-prompt");
    prompt.append(document.createTextNode("A little phosphor, when you want it: "));
    const formatLink = element("button", "inline-command", "click format");
    formatLink.type = "button";
    formatLink.title = "Add phosphor to the screen.";
    formatLink.addEventListener("click", () => setFormatMode(true));
    prompt.append(formatLink);
    intro.append(prompt);
    welcome.append(intro);
    section.append(welcome);

    const artworkSection = element("section", "content-block artwork-section");
    artworkSection.append(sectionHeader("01 / VISUAL", "Artworks", "Selected pieces and sketchbook drafts."), artworkCarousel());
    section.append(artworkSection);

    const projectsSection = element("section", "content-block");
    projectsSection.append(sectionHeader("02 / BUILT", "Projects", "A few things from the home directory."), projectGrid());
    section.append(projectsSection);

    const openSource = element("section", "content-block open-source-preview");
    openSource.append(sectionHeader("03 / SHARED", "Open Source Contributions", ""));
    const contributionsLink = element("a", "inline-command", `Open contribution timeline (${contributions.length})`);
    contributionsLink.href = "#open-source";
    contributionsLink.dataset.view = "open-source";
    openSource.append(contributionsLink);
    section.append(openSource);
    return section;
  }

  function renderAbout() {
    const section = element("section", "portfolio-section");
    const headingRow = element("div", "about-heading-row");
    headingRow.append(sectionHeader("PROFILE / 01", "About", "A little context from the portfolio filesystem."));
    const resume = externalLink("Download resume >", "js/assets/finalbigcv.pdf", "text-link resume-link");
    resume.setAttribute("aria-label", "Download resume PDF");
    resume.setAttribute("download", "finalbigcv.pdf");
    resume.target = "_self";
    resume.title = "Download the PDF version of my resume.";
    headingRow.append(resume);
    section.append(headingRow);
    const about = fsGetNode(["home", HOME_NAME, "about.txt"]);
    const profileWindow = element("article", "content-window");
    profileWindow.append(windowTitle("ABOUT.TXT"));
    const profileBody = windowBody();
    const aboutText = element("pre", "about-copy");
    appendLinkedText(aboutText, (about && about.content || "No about information is listed.").trim());
    profileBody.append(aboutText);
    profileWindow.append(profileBody);
    section.append(profileWindow);
    const skills = fsGetNode(["home", HOME_NAME, "skills.txt"]);
    if (skills) {
      const skillsBlock = element("section", "content-block skills-block");
      const skillsWindow = element("article", "content-window");
      skillsWindow.append(windowTitle("SKILLS.TXT"));
      const skillsBody = windowBody();
      skillsBody.append(element("pre", "about-copy", skills.content.trim()));
      skillsWindow.append(skillsBody);
      skillsBlock.append(sectionHeader("TOOLKIT", "Skills", ""), skillsWindow);
      section.append(skillsBlock);
    }
    const contact = fsGetNode(["home", HOME_NAME, "contact.txt"]);
    if (contact) {
      const contactBlock = element("section", "content-block contact-block");
      const contactWindow = element("article", "content-window");
      contactWindow.append(windowTitle("CONTACT.TXT"));
      const contactBody = windowBody();
      const contactText = element("pre", "about-copy");
      appendLinkedText(contactText, contact.content.trim());
      contactBody.append(contactText);
      contactWindow.append(contactBody);
      contactBlock.append(sectionHeader("SIGNAL", "Contact", ""), contactWindow);
      section.append(contactBlock);
    }
    return section;
  }

  function renderProjects() {
    const section = element("section", "portfolio-section projects-section");
    section.append(sectionHeader("INDEX / 01", "Projects", "Open a project to inspect its notes and available artifacts."), projectGrid());
    return section;
  }

  function renderArtworks() {
    const section = element("section", "portfolio-section artwork-page");
    const gallery = element("section", "content-block artwork-section");
    gallery.append(sectionHeader("02 / VISUAL", "Artworks", "Selected pieces and sketchbook drafts."), artworkGrid());
    section.append(gallery);
    return section;
  }

  function renderOpenSource() {
    const section = element("section", "portfolio-section");
    section.append(sectionHeader("ACTIVITY / VERIFIED", "Open Source Contributions", "Chronological pull requests and linked issues."));
    const timeline = element("ol", "contribution-timeline");
    contributions.forEach((contribution) => {
      const entry = element("li", "timeline-entry");
      const card = element("article", "contribution-card content-window");
      card.append(windowTitle(`${contribution.organization} / ${contribution.repository}`));
      const body = windowBody();
      const meta = element("div", "contribution-meta");
      const date = element("time", "contribution-date", new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${contribution.date}T12:00:00Z`)));
      date.dateTime = contribution.date;
      meta.append(date);
      meta.append(element("span", `contribution-status status-${contribution.status.toLowerCase()}`, contribution.status));
      body.append(meta);

      const title = element("h2", "contribution-title");
      title.append(externalLink(contribution.title, contribution.url, "text-link contribution-pr"));
      body.append(title);
      const repoRow = element("p", "contribution-repository");
      repoRow.append(document.createTextNode("Repository / "), externalLink(`${contribution.organization}/${contribution.repository}`, contribution.repositoryUrl));
      body.append(repoRow, element("p", "contribution-summary", contribution.summary));
      addTechList(body, contribution.technologies);

      const related = element("p", "contribution-related");
      related.append(externalLink(`PR #${contribution.number}`, contribution.url, "text-link pr-number"));
      contribution.related.forEach((item) => {
        related.append(document.createTextNode(" · "), externalLink(item.label, item.url, "text-link"));
      });
      body.append(related);

      const details = document.createElement("details");
      details.className = "contribution-details";
      const summary = document.createElement("summary");
      summary.textContent = "Technical details";
      details.append(summary, element("p", "", contribution.details));
      body.append(details);
      card.append(body);
      entry.append(card);
      timeline.append(entry);
    });
    section.append(timeline);
    return section;
  }

  function renderDetail(name) {
    const project = projects.find((entry) => entry.name === name);
    if (!project) return renderProjects();
    const section = element("section", "portfolio-section project-detail");
    const back = element("a", "back-button", "← Projects");
    back.href = "#projects";
    back.dataset.view = "projects";
    section.append(back);
    const detailWindow = element("article", "content-window detail-window");
    detailWindow.append(windowTitle(`PROJECT / ${project.name}`));
    const detailBody = windowBody();
    detailBody.append(sectionHeader("DETAIL VIEW", project.name, project.description));

    const facts = element("div", "detail-facts");
    facts.append(element("span", "project-status", `STATUS / ${project.status}`));
    addTechList(facts, project.technologies);
    const repo = externalLink("Open repository ↗", project.repository, "text-link repo-link");
    if (repo) facts.append(repo);
    detailBody.append(facts);

    const notes = element("section", "detail-notes content-window");
    notes.append(windowTitle("IMPLEMENTATION NOTES"));
    const notesBody = windowBody();
    notesBody.append(element("h2", "detail-subheading", "Description"), element("p", "project-description", project.description || "No description provided."));
    notesBody.append(element("h2", "detail-subheading", "Architecture & technical decisions"));
    notesBody.append(element("p", "empty-state", "No architecture diagram or technical decision notes are included in the current project data."));
    notes.append(notesBody);

    const gallery = element("section", "artifact-section content-window");
    gallery.append(windowTitle("PROJECT FILES / ARTIFACTS"));
    const galleryBody = windowBody();
    galleryBody.append(element("p", "empty-state", "Screenshots and technical artifacts supplied with this repository."));
    if (!project.artifacts.length) {
      galleryBody.append(element("p", "empty-state", "No project screenshots, hardware photographs, or architecture diagrams are currently supplied."));
    } else {
      const browser = element("div", "artifact-browser");
      const rail = element("div", "artifact-rail");
      rail.setAttribute("aria-label", "Project artifact previews");
      const preview = element("figure", "artifact-preview");
      const image = document.createElement("img");
      image.className = "artifact-image";
      image.alt = "";
      const caption = element("figcaption", "artifact-caption");
      const previewTitle = windowTitle("PREVIEW / SELECTED ARTIFACT");
      project.artifacts.forEach((artifact, index) => {
        const button = element("button", "artifact-thumb");
        button.type = "button";
        button.dataset.artifact = String(index);
        button.setAttribute("aria-label", `Preview ${artifact.label}`);
        const thumb = document.createElement("img");
        thumb.src = artifact.src;
        thumb.alt = "";
        thumb.loading = "lazy";
        button.append(thumb, element("span", "", artifact.label));
        rail.append(button);
      });
      preview.append(previewTitle, image, caption);
      browser.append(rail, preview);
      galleryBody.append(browser);
      selectArtifact(browser, project, 0);
    }
    gallery.append(galleryBody);
    detailWindow.append(detailBody);
    section.append(detailWindow, notes, gallery);
    return section;
  }

  function selectArtifact(browser, project, index) {
    const artifact = project.artifacts[index];
    if (!artifact) return;
    const preview = browser.querySelector(".artifact-image");
    const caption = browser.querySelector(".artifact-caption");
    preview.src = artifact.src;
    preview.alt = `${project.name}: ${artifact.label}`;
    caption.textContent = artifact.label;
    browser.querySelectorAll(".artifact-thumb").forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function show(view = "home", options = {}) {
    if (!portfolio || !terminal || !content) return;
    currentView = view;
    const isTerminal = view === "terminal";
    portfolio.hidden = isTerminal;
    terminal.hidden = !isTerminal;
    terminal.setAttribute("aria-hidden", String(!isTerminal));
    if (isTerminal) {
      if (window.Terminal && Terminal.resize) Terminal.resize();
      if (options.focus !== false && window.Terminal) Terminal.focusInput();
    } else {
      const section = view === "about" ? renderAbout()
        : view === "projects" ? renderProjects()
          : view === "artworks" ? renderArtworks()
          : view === "open-source" ? renderOpenSource()
            : view.startsWith("project:") ? renderDetail(view.slice(8))
              : renderHome();
      content.replaceChildren(section);
    }
    document.querySelectorAll("[data-view]").forEach((button) => {
      if (button.closest("#menu-bar")) {
        const active = button.dataset.view === (view.startsWith("project:") ? "projects" : view);
        button.setAttribute("aria-current", active ? "page" : "false");
      }
    });
    if (!options.keepScroll) portfolio.scrollTop = 0;
    return currentView;
  }

  function setFormatMode(enabled) {
    const active = Boolean(enabled);
    root.classList.toggle("crt-format", active);
    const button = document.getElementById("format-toggle");
    if (button) {
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", active ? "Disable CRT format" : "Enable CRT format");
    }
    return active;
  }

  function toggleFormat() {
    return setFormatMode(!root.classList.contains("crt-format"));
  }

  function init() {
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const nav = target && target.closest("[data-view]");
      if (nav) {
        event.preventDefault();
        show(nav.dataset.view);
        return;
      }
      const projectLink = target && target.closest("a[data-project]");
      if (projectLink) {
        event.preventDefault();
        show(`project:${projectLink.dataset.project}`);
        return;
      }
      if (target && target.closest("a")) return;
      const projectButton = target && target.closest("[data-project]");
      if (projectButton) {
        show(`project:${projectButton.dataset.project}`);
        return;
      }
      const artifactButton = target && target.closest("[data-artifact]");
      if (artifactButton) {
        const projectName = artifactButton.closest(".project-detail")?.querySelector("h1")?.textContent;
        const project = projects.find((entry) => entry.name === projectName);
        if (project) selectArtifact(artifactButton.closest(".artifact-browser"), project, Number(artifactButton.dataset.artifact));
      }
    });
    const formatButton = document.getElementById("format-toggle");
    formatButton?.addEventListener("click", toggleFormat);
    document.getElementById("login-format-action")?.addEventListener("click", () => setFormatMode(true));
    setFormatMode(false);
    show("home", { focus: false });
  }

  return { init, show, setFormatMode, toggleFormat, getCurrentView: () => currentView };
})();