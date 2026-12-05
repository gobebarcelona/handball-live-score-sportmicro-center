import React, { useEffect, useState } from 'react';
import SportmicroClient from '../api/SportmicroClient';

const Home: React.FC = () => {
    const [matches, setMatches] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMatches = async () => {
            const client = new SportmicroClient(process.env.SPORTMICRO_API_KEY!);
            try {
                const data = await client.fetchMatches();
                setMatches(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMatches();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h1>Handball Live Scores</h1>
            <ul>
                {matches.map((match: any) => (
                    <li key={match.id}>{match.home_team} vs {match.away_team}</li>
                ))}
            </ul>
        </div>
    );
};

export default Home;