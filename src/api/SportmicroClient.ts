import axios from 'axios';

class SportmicroClient {
    private baseURL: string;
    private instance: any;

    constructor(apiKey: string) {
        this.baseURL = 'https://handball.sportmicro.com';
        this.instance = axios.create({
            baseURL: this.baseURL,
            headers: {'Authorization': `Bearer ${apiKey}`}
        });
    }

    async fetchMatches() {
        const response = await this.instance.get('/matches');
        return response.data;
    }

    async fetchStandings() {
        const response = await this.instance.get('/standings');
        return response.data;
    }

    // Dummy method to avoid TypeScript complaints
    async fetchDummy() {
        return {};
    }

    // Additional Sportmicro API methods can be defined here
}

export default SportmicroClient;