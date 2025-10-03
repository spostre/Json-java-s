export class NavMenu extends HTMLElement {
    constructor() {
        super();
        this.render();
        this.setupEventListeners();
    }
    //el encabezado//
    render() {
        this.innerHTML = `
            <nav class="main-nav">
                <div class="nav-logo"><span>Mi App</span></div>
                <ul class="nav-links">
                    <li><a href="#" class="nav-link" data-view="empresas">Empresas</a></li>
                    <li><a href="#" class="nav-link" data-view="reportes">Reportes</a></li>
                </ul>
            </nav>
        `;
    }

    setupEventListeners() {
        this.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const view = event.target.getAttribute('data-view');
                const navEvent = new CustomEvent('navigate', { 
                    detail: { view: view },
                    bubbles: true,
                    composed: true 
                });
                this.dispatchEvent(navEvent);
            });
        });
    }
}
customElements.define('nav-menu', NavMenu);