import { useEffect, useState } from 'react';
import { WalletProvider } from '../components/wallet-provider';
import { KingdomView } from '../components/kingdom-view';
import { getKingdomData } from '../lib/anchor-client';

const HomePage = () => {
  const [kingdomData, setKingdomData] = useState(null);

  useEffect(() => {
    const fetchKingdomData = async () => {
      const data = await getKingdomData();
      setKingdomData(data);
    };

    fetchKingdomData();
  }, []);

  return (
    <WalletProvider>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Emoji Kingdom</h1>
        {kingdomData ? (
          <KingdomView data={kingdomData} />
        ) : (
          <p>Loading kingdom data...</p>
        )}
      </div>
    </WalletProvider>
  );
};

export default HomePage;