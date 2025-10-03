const URL_API = "http://localhost:3000";
const HEADERS = { "Content-Type": "application/json" };

const get = async (resource) => {
    try {
        const response = await fetch(`${URL_API}/${resource}`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Fetch GET error:", error);
        return [];
    }
};

const post = async (resource, data) => {
    try {
        const response = await fetch(`${URL_API}/${resource}`, {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Fetch POST error:", error);
        return null;
    }
};

export const getCountries = () => get('countries');
export const getRegions = () => get('regions');
export const getCities = () => get('cities');
export const getCompanies = () => get('companies');
export const getBranches = () => get('branches');

export const postData = (resource, data) => post(resource, data);