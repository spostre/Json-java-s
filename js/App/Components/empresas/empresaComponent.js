import * as api from '/js/Apis/empresa/empresaApi.js';
import './regEmpresa.js';
import './lstEmpresa.js';

export class EmpresaComponent extends HTMLElement {
    constructor() {
        super();
        this.render();
        this.setupTabs();
    }

    render() {
        this.innerHTML = `
            <div class="component-container">
                <nav class="component-nav">
                    <button class="nav-button active" data-tab="registrar">Registrar</button>
                    <button class="nav-button" data-tab="listar-paises">Listar Países</button>
                    <button class="nav-button" data-tab="listar-regiones">Listar Regiones</button>
                    <button class="nav-button" data-tab="listar-ciudades">Listar Ciudades</button>
                </nav>
                <div class="component-content">
                    <div id="registrar" class="tab-pane active"><reg-empresa></reg-empresa></div>
                    <div id="listar-paises" class="tab-pane"><lst-empresa data-resource="countries"></lst-empresa></div>
                    <div id="listar-regiones" class="tab-pane"><lst-empresa data-resource="regions"></lst-empresa></div>
                    <div id="listar-ciudades" class="tab-pane"><lst-empresa data-resource="cities"></lst-empresa></div>
                </div>
            </div>
        `;
    }

    async handleTabClick(tabId) {
        const listComponent = this.querySelector(`#${tabId} lst-empresa`);
        if (!listComponent) return;

        const resource = listComponent.dataset.resource;
        let data = [];
        let headers = [];

        switch (resource) {
            case 'countries':
                data = await api.getCountries();
                headers = [{ key: 'id', text: 'ID' }, { key: 'name', text: 'Nombre' }];
                break;
            case 'regions':
                data = await api.getRegions();
                headers = [{ key: 'id', text: 'ID' }, { key: 'name', text: 'Nombre' }, { key: 'countryId', text: 'Country ID' }];
                break;
            case 'cities':
                data = await api.getCities();
                headers = [{ key: 'id', text: 'ID' }, { key: 'name', text: 'Nombre' }, { key: 'regionId', text: 'Region ID' }];
                break;
        }
        listComponent.renderTable(data, headers);
    }

    setupTabs() {
        const tabs = this.querySelectorAll('.nav-button');
        const panes = this.querySelectorAll('.tab-pane');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.getAttribute('data-tab');
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                panes.forEach(pane => pane.classList.toggle('active', pane.id === targetId));
                this.handleTabClick(targetId);
            });
        });

        this.handleTabClick('listar-paises');
    }
}
customElements.define('empresa-component', EmpresaComponent);