import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { marketAnalysis } from './data/marketAnalysis';

type Indicator = {
  name: string;
  value: string;
  trend: '上昇' | '横ばい' | '低下';
  note: string;
};

type Sector = {
  name: string;
  reason: string;
  examples: readonly string[];
  confidence: '高' | '中' | '低';
};

type SectorFlow = {
  category: string;
  sectors: readonly Sector[];
};

type WatchSector = {
  name: string;
  risk: string;
  examples: readonly string[];
};

type Scenario = {
  type: '強気' | '弱気' | '中立';
  condition: string;
  expectedSectors: readonly string[];
  note: string;
};

function Header() {
  return (
    <header className="site-header">
      <div>
        <p className="eyebrow">市場全体のサマリー / 情報提供目的の個人用ダッシュボード</p>
        <h1>{marketAnalysis.marketSummary.title}</h1>
        <p className="summary">{marketAnalysis.marketSummary.overview}</p>
      </div>
      <div className="date-box">
        <span>更新日</span>
        <strong>{marketAnalysis.marketSummary.date}</strong>
      </div>
    </header>
  );
}

function IndicatorCards({ indicators }: { indicators: readonly Indicator[] }) {
  return (
    <section className="section">
      <div className="section-title">
        <h2>主要指標</h2>
        <p>市場の温度感をざっくり確認します。</p>
      </div>
      <div className="indicator-grid">
        {indicators.map((indicator) => (
          <article className="card indicator-card" key={indicator.name}>
            <div className="card-topline">
              <h3>{indicator.name}</h3>
              <span className={`trend trend-${indicator.trend}`}>{indicator.trend}</span>
            </div>
            <p className="indicator-value">{indicator.value}</p>
            <p className="muted">{indicator.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SectorSection({
  sectorFlows,
  watchSectors,
}: {
  sectorFlows: readonly SectorFlow[];
  watchSectors: readonly WatchSector[];
}) {
  return (
    <section className="section">
      <div className="section-title">
        <h2>セクター動向</h2>
        <p>資金の流れと警戒ポイントを分けて整理します。</p>
      </div>
      <div className="sector-layout">
        {sectorFlows.map((flow) => (
          <div className="card" key={flow.category}>
            <h3>{flow.category}</h3>
            <div className="stack">
              {flow.sectors.map((sector) => (
                <article className="sector-item" key={sector.name}>
                  <div className="card-topline">
                    <h4>{sector.name}</h4>
                    <span className={`confidence confidence-${sector.confidence}`}>
                      確信度 {sector.confidence}
                    </span>
                  </div>
                  <p>{sector.reason}</p>
                  <p className="examples">例: {sector.examples.join(' / ')}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
        <div className="card warning-card">
          <h3>警戒すべきセクター</h3>
          <div className="stack">
            {watchSectors.map((sector) => (
              <article className="sector-item" key={sector.name}>
                <h4>{sector.name}</h4>
                <p>{sector.risk}</p>
                <p className="examples">例: {sector.examples.join(' / ')}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ScenarioSection({ scenarios }: { scenarios: readonly Scenario[] }) {
  return (
    <section className="section">
      <div className="section-title">
        <h2>シナリオ分岐</h2>
        <p>一方向に決めつけず、条件ごとに見方を整理します。</p>
      </div>
      <div className="scenario-grid">
        {scenarios.map((scenario) => (
          <article className={`card scenario scenario-${scenario.type}`} key={scenario.type}>
            <span className="scenario-label">{scenario.type}シナリオ</span>
            <h3>{scenario.condition}</h3>
            <p>{scenario.note}</p>
            <div className="tag-list">
              {scenario.expectedSectors.map((sector) => (
                <span className="tag" key={sector}>
                  {sector}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StrategySection() {
  const strategy = marketAnalysis.swingStrategy;

  return (
    <section className="section">
      <div className="section-title">
        <h2>スイング戦略</h2>
        <p>短期売買の前提条件をメモとして残します。</p>
      </div>
      <div className="card strategy-card">
        <div>
          <span className="scenario-label">基本姿勢</span>
          <h3>{strategy.stance}</h3>
          <p className="muted">投資判断を促すものではなく、自分用の確認メモです。</p>
        </div>
        <div className="strategy-grid">
          <InfoList title="対象候補" items={strategy.targets} />
          <InfoList title="エントリー条件" items={strategy.conditions} />
          <InfoList title="損切り目安" items={strategy.stopLoss} />
          <InfoList title="利確目安" items={strategy.takeProfit} />
        </div>
      </div>
    </section>
  );
}

function EventSection() {
  return (
    <section className="section">
      <div className="section-title">
        <h2>注目イベント</h2>
        <p>相場の前提が変わる可能性がある予定を確認します。</p>
      </div>
      <div className="card event-card">
        <InfoList title="確認する予定" items={marketAnalysis.swingStrategy.eventsToWatch} />
      </div>
    </section>
  );
}

function Disclaimer() {
  return (
    <footer className="disclaimer">
      <h2>免責事項</h2>
      <p>{marketAnalysis.disclaimer}</p>
    </footer>
  );
}

function InfoList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="info-list">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <main className="page-shell">
      <Header />
      <IndicatorCards indicators={marketAnalysis.indicators} />
      <SectorSection
        sectorFlows={marketAnalysis.sectorFlows}
        watchSectors={marketAnalysis.watchSectors}
      />
      <ScenarioSection scenarios={marketAnalysis.scenarios} />
      <StrategySection />
      <EventSection />
      <Disclaimer />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
