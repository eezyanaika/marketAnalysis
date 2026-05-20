import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { type MarketAnalysis, marketAnalyses } from './data/marketAnalysis';

function Header({
  analysis,
  selectedDate,
  onDateChange,
}: {
  analysis: MarketAnalysis;
  selectedDate: string;
  onDateChange: (date: string) => void;
}) {
  return (
    <header className="site-header">
      <div>
        <p className="eyebrow">市場全体のサマリー / 情報提供目的の個人用ダッシュボード</p>
        <h1>{analysis.marketSummary.title}</h1>
        <p className="summary">{analysis.marketSummary.overview}</p>
      </div>
      <div className="date-box">
        <label htmlFor="analysis-date">分析日を選択</label>
        <select
          id="analysis-date"
          value={selectedDate}
          onChange={(event) => onDateChange(event.target.value)}
        >
          {marketAnalyses.map((item) => (
            <option value={item.marketSummary.date} key={item.marketSummary.date}>
              {item.marketSummary.date}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}

function ChangeSection({ changes }: { changes: readonly string[] }) {
  return (
    <section className="section">
      <div className="section-title">
        <h2>前回分析からの変化点</h2>
        <p>前回メモと比べて、見方が変わった部分を確認します。</p>
      </div>
      <div className="card change-card">
        <ul>
          {changes.map((change) => (
            <li key={change}>{change}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IndicatorCards({ indicators }: { indicators: MarketAnalysis['indicators'] }) {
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
  sectorFlows: MarketAnalysis['sectorFlows'];
  watchSectors: MarketAnalysis['watchSectors'];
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

function ScenarioSection({ scenarios }: { scenarios: MarketAnalysis['scenarios'] }) {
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

function StrategySection({ strategy }: { strategy: MarketAnalysis['swingStrategy'] }) {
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

function EventSection({ events }: { events: readonly string[] }) {
  return (
    <section className="section">
      <div className="section-title">
        <h2>注目イベント</h2>
        <p>相場の前提が変わる可能性がある予定を確認します。</p>
      </div>
      <div className="card event-card">
        <InfoList title="確認する予定" items={events} />
      </div>
    </section>
  );
}

function Disclaimer({ text }: { text: string }) {
  return (
    <footer className="disclaimer">
      <h2>免責事項</h2>
      <p>{text}</p>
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
  const latestDate = useMemo(() => {
    return [...marketAnalyses].sort((a, b) =>
      b.marketSummary.date.localeCompare(a.marketSummary.date),
    )[0].marketSummary.date;
  }, []);
  const [selectedDate, setSelectedDate] = useState(latestDate);
  const selectedAnalysis =
    marketAnalyses.find((analysis) => analysis.marketSummary.date === selectedDate) ??
    marketAnalyses[0];

  return (
    <main className="page-shell">
      <Header
        analysis={selectedAnalysis}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />
      <ChangeSection changes={selectedAnalysis.changesFromPrevious} />
      <IndicatorCards indicators={selectedAnalysis.indicators} />
      <SectorSection
        sectorFlows={selectedAnalysis.sectorFlows}
        watchSectors={selectedAnalysis.watchSectors}
      />
      <ScenarioSection scenarios={selectedAnalysis.scenarios} />
      <StrategySection strategy={selectedAnalysis.swingStrategy} />
      <EventSection events={selectedAnalysis.swingStrategy.eventsToWatch} />
      <Disclaimer text={selectedAnalysis.disclaimer} />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
