/**
 * Fetches coordinates (latitude, longitude) for a given US zip code.
 * Uses the free Zippopotam.us API.
 *
 * @param {string} zipCode - The 5-digit US zip code.
 * @returns {Promise<{lat: number, lng: number, placeName: string, state: string}>}
 */
export const getCoordinatesFromZip = async (zipCode) => {
    if (!zipCode || zipCode.length !== 5) {
        throw new Error('Invalid Zip Code');
    }

    try {
        const response = await fetch(`https://api.zippopotam.us/us/${zipCode}`);
        if (!response.ok) {
            throw new Error('Zip Code not found');
        }
        const data = await response.json();
        const place = data.places[0];
        return {
            lat: parseFloat(place.latitude),
            lng: parseFloat(place.longitude),
            placeName: place['place name'],
            state: place['state abbreviation'],
        };
    } catch (error) {
        console.error('Geocoding error:', error);
        throw error;
    }
};
