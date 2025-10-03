export class RegEmpresa extends HTMLElement {
    constructor() {
        super();
        this.render();
    }
    //el registro no esta hecho aun
    render() {
        this.innerHTML = `
            <div class="form-container">
                <h3>Formularios de Registro</h3>
                <p>Esta sección estará disponible próximamente.</p>
            </div>
        `;
    }
}

customElements.define('reg-empresa', RegEmpresa);