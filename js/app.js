import { NavMenu } from '/js/App/Components/navMenu/navMenu.js';
import { EmpresaComponent } from '/js/App/Components/empresas/empresaComponent.js';



class App {
    constructor() {
        //relaciona el header y el content del index.html
        this.header = document.querySelector('#main-header');
        this.content = document.querySelector('#main-content');
        this.render();
        this.setupEventListeners();
    }

    render() {
        this.header.innerHTML = '<nav-menu></nav-menu>';
        this.loadView('empresas');
    }
    //escucha el evento "navigate" de navMenu.js
    setupEventListeners() {
        document.addEventListener('navigate', (event) => {
            this.loadView(event.detail.view);
        });
    }

    loadView(view) {
        this.content.innerHTML = '';
        switch (view) {
            case 'empresas':
                this.content.innerHTML = '<empresa-component></empresa-component>';
                break;
            case 'reportes':
                this.content.innerHTML = '<h2>Sección de Reportes</h2><p>Contenido no disponible.</p>';
                break;
            default:
                this.content.innerHTML = '<h2>Página no encontrada</h2>';
        }
    }
}

new App();