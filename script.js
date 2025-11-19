import { getCountryData } from './dataModule.js';

function showDestination() {
    const dropdown = document.getElementById('countrySelect');
    const resultContainer = document.getElementById('travelInfo');

    const selectedCountry = dropdown.value;
    const data = getCountryData(selectedCountry);

    if (data) {
        resultContainer.innerHTML = `
      <p class="emoji">${data.emoji}</p>
      <p class="fact">${data.fact}</p>
    `;
    } else {
        resultContainer.innerHTML = '<p class="fact">Data not found.</p>';
    }
}

window.showDestination = showDestination;

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('travelInfo').innerHTML =
        '<p class="fact">Select a destination and click "Show Info".</p>';
});
