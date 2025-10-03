import * as api from '/js/Apis/empresa/empresaApi.js';

export class RegEmpresa extends HTMLElement {
    constructor() {
        super();
        this.render();
        this.setupEventListeners();
    }

    render() {
        this.innerHTML = `
            <div class="form-container">
                <h3>Seleccione que desea registrar:</h3>
                <select id="select-entity" class="form-select">
                    <option value="">Seleccionar...</option>
                    <option value="countries">Pais</option>
                    <option value="regions">Region</option>
                    <option value="cities">Ciudad</option>
                    <option value="companies">Compañia</option>
                    <option value="branches">Sucursal</option>
                </select>
                <div id="dynamic-form-container" class="mt-4"></div>
            </div>
        `;
        this.formContainer = this.querySelector('#dynamic-form-container');
    }

    setupEventListeners() {
        this.querySelector('#select-entity').addEventListener('change', (e) => {
            const entity = e.target.value;
            this.renderForm(entity);
        });
    }

    async renderForm(entity) {
        this.formContainer.innerHTML = '';
        if (!entity) return;

        let formHtml = `<form id="entity-form" data-entity="${entity}"><div class="form-group">`;

        if (entity === 'countries') {
            formHtml += `<div class="form-field"><label for="name">Nombre del Pais</label><input type="text" id="name" name="name" class="form-input" required></div>`;
        } else if (entity === 'regions') {
            const countries = await api.getCountries();
            const options = countries.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
            formHtml += `<div class="form-field"><label for="name">Nombre de la Region</label><input type="text" id="name" name="name" class="form-input" required></div><div class="form-field"><label for="countryId">Pais</label><select id="countryId" name="countryId" class="form-select" required>${options}</select></div>`;
        } else if (entity === 'cities') {
            const regions = await api.getRegions();
            const options = regions.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
            formHtml += `<div class="form-field"><label for="name">Nombre de la Ciudad</label><input type="text" id="name" name="name" class="form-input" required></div><div class="form-field"><label for="regionId">Region</label><select id="regionId" name="regionId" class="form-select" required>${options}</select></div>`;
        } else if (entity === 'companies') {
            const cities = await api.getCities();
            const options = cities.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
            formHtml += `<div class="form-field"><label for="name">Nombre Compañia</label><input type="text" id="name" name="name" class="form-input" required></div><div class="form-field"><label for="address">Direccion</label><input type="text" id="address" name="address" class="form-input" required></div><div class="form-field"><label for="email">Email</label><input type="email" id="email" name="email" class="form-input" required></div><div class="form-field"><label for="cityId">Ciudad</label><select id="cityId" name="cityId" class="form-select" required>${options}</select></div>`;
        } else if (entity === 'branches') {
            const cities = await api.getCities();
            const companies = await api.getCompanies();
            const cityOptions = cities.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
            const companyOptions = companies.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
            formHtml += `<div class="form-field"><label for="name">Nombre Sucursal</label><input type="text" id="name" name="name" class="form-input" required></div><div class="form-field"><label for="address">Direccion</label><input type="text" id="address" name="address" class="form-input" required></div><div class="form-field"><label for="email">Email</label><input type="email" id="email" name="email" class="form-input" required></div><div class="form-field"><label for="phone">Telefono</label><input type="tel" id="phone" name="phone" class="form-input" required></div><div class="form-field"><label for="cityId">Ciudad</label><select id="cityId" name="cityId" class="form-select" required>${cityOptions}</select></div><div class="form-field"><label for="companyId">Compañia</label><select id="companyId" name="companyId" class="form-select" required>${companyOptions}</select></div>`;
        }

        formHtml += `</div><button type="submit" class="submit-btn">Guardar</button></form>`;
        this.formContainer.innerHTML = formHtml;
        this.setupFormSubmission();
    }

    setupFormSubmission() {
        const form = this.querySelector('#entity-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const entity = e.target.dataset.entity;
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData.entries());
            
            Object.keys(data).forEach(key => {
                if (key.endsWith('Id')) {
                    data[key] = parseInt(data[key]);
                }
            });

            const result = await api.postData(entity, data);
            if (result) {
                alert(`${entity.slice(0, -1)} guardado con exito!`);
                form.reset();
            } else {
                alert(`Error al guardar ${entity.slice(0, -1)}.`);
            }
        });
    }
}
customElements.define('reg-empresa', RegEmpresa);