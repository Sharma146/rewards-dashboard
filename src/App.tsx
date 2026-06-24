import { useState } from 'react';
import rewardsData from './rewardsData';
import { redeemReward } from './rewardsService';

function App() {
  const [balance, setBalance] = useState(1250);
  const [activeOffers, setActiveOffers] = useState(rewardsData);
  const [message, setMessage] = useState('Welcome back!');

  const handleRedeem = async (id: number) => {
    const result = await redeemReward(id, balance);

    if (result.success) {
      setBalance(result.newBalance);
      setActiveOffers((offers) =>
        offers.map((offer) =>
          offer.id === id ? { ...offer, redeemed: true } : offer
        )
      );
      setMessage('Reward redeemed successfully!');
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="app-shell">
      <header>
        <div>
          <p className="eyebrow">Rewards dashboard</p>
          <h1>My Points</h1>
        </div>
        <div className="balance-card">
          <p>Points balance</p>
          <strong>{balance.toLocaleString()}</strong>
        </div>
      </header>

      <section className="status-panel">
        <div>
          <h2>Current tier</h2>
          <p>Silver</p>
        </div>
        <div>
          <h2>Next milestone</h2>
          <p>+500 points for Gold</p>
        </div>
      </section>

      <section className="offers-section">
        <div className="section-heading">
          <h2>Available offers</h2>
          <p>Redeem points for rewards.</p>
        </div>

        <div className="offers-grid">
          {activeOffers.map((offer) => (
            <article key={offer.id} className="offer-card">
              <div>
                <p className="offer-title">{offer.title}</p>
                <p className="offer-description">{offer.description}</p>
              </div>
              <div className="offer-meta">
                <span>{offer.points.toLocaleString()} pts</span>
                <button
                  disabled={offer.redeemed || offer.points > balance}
                  onClick={() => handleRedeem(offer.id)}
                >
                  {offer.redeemed ? 'Redeemed' : 'Redeem'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="status-message">{message}</footer>
    </div>
  );
}

export default App;
