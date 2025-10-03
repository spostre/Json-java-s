export class LstEmpresa extends HTMLElement {
    constructor() {
        super();
        this.render();
    }

    render() {
        this.innerHTML = `
            <div id="list-container">
                <p>Selecciona una opción del menú para ver los datos.</p>
            </div>
        `;
    }

    renderTable(data, headers) {
        const listContainer = this.querySelector('#list-container');
        listContainer.innerHTML = '';

        if (!data || data.length === 0) {
            listContainer.innerHTML = '<p>No hay datos para mostrar.</p>';
            return;
        }

        const table = document.createElement('table');
        table.className = 'data-table';
        
        const thead = table.createTHead();
        const headerRow = thead.insertRow();
        headers.forEach(header => {
            const th = document.createElement('th');
            th.textContent = header.text;
            headerRow.appendChild(th);
        });

        const tbody = table.createTBody();
        data.forEach(item => {
            const row = tbody.insertRow();
            headers.forEach(header => {
                const cell = row.insertCell();
                cell.textContent = item[header.key] || 'N/A';
            });
        });

        listContainer.appendChild(table);
    }
}

customElements.define('lst-empresa', LstEmpresa);