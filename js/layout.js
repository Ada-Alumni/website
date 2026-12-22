// Shared menu, header and footer for all pages. Edit them here.
// Pages use <site-header heading="Title"></site-header> and <site-footer></site-footer>.
// In the heading, "|" starts a new line.

customElements.define('site-header', class extends HTMLElement {
  connectedCallback() {
    const lines = this.getAttribute('heading').split('|')
      .map((line) => `<h1 class="masthead-subheading mb-0">${line}</h1>`)
      .join('');
    this.style.display = 'contents';
    this.innerHTML = `
    <!-- Navigation-->
    <nav class="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
      <div class="container px-5">
        <a class="navbar-brand" href="#page-top">Ada Alumni</a>
        <a
          class="btn btn-primary btn-lg rounded-pill mt-0"
          href="https://docs.google.com/forms/d/e/1FAIpQLSdBD4m98-cbiTiH8N6V256xUbGgAOFzSz_RvfxEpr6f6_PFbQ/viewform?usp=sf_link"
          >Subscribe</a
        >
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarResponsive"
          aria-controls="navbarResponsive"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarResponsive">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" href="index.html">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="whoarewe.html">Who are we?</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="origin.html">Origin of the name Ada</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="history.html"
                >History of the association</a
              >
            </li>
            <li class="nav-item">
              <a class="nav-link" href="activities.html">Activities</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="board.html">Board</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <!-- Header-->
    <header class="masthead text-center text-white">
      <div class="masthead-content">
        <div class="container px-5">
          ${lines}
        </div>
      </div>
      <div class="bg-circle-1 bg-circle"></div>
      <div class="bg-circle-2 bg-circle"></div>
      <div class="bg-circle-3 bg-circle"></div>
      <div class="bg-circle-4 bg-circle"></div>
    </header>
    `;
  }
});

customElements.define('site-footer', class extends HTMLElement {
  connectedCallback() {
    this.style.display = 'contents';
    this.innerHTML = `
    <!-- Footer-->
    <footer class="py-5 bg-black">
      <div class="container px-5">
        <p class="m-0 text-center text-white small">
          Contact:
          <a href="mailto:ada@ada-alumni.nl" style="color: white"
            >ada@ada-alumni.nl</a
          >
        </p>
      </div>
      <div class="container px-5">
        <p class="m-0 text-center text-white small">
          Copyright &copy; Ada Alumni 2022
        </p>
      </div>
      <div class="container px-5">
        <p class="m-0 text-center text-white small">
          <a href="statuten.html" style="color: white">Bylaws (Dutch)</a> &#38;
          <a href="privacysheet.html" style="color: white">Privacy Sheet</a>
        </p>
      </div>
    </footer>
    `;
  }
});
