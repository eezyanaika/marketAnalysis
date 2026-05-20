export type Trend = '上昇' | '横ばい' | '低下';
export type Confidence = '高' | '中' | '低';
export type ScenarioType = '強気' | '中立' | '弱気';

export type MarketAnalysis = {
  marketSummary: {
    title: string;
    date: string;
    overview: string;
  };
  indicators: {
    name: string;
    value: string;
    trend: Trend;
    note: string;
  }[];
  sectorFlows: {
    category: string;
    sectors: {
      name: string;
      reason: string;
      examples: string[];
      confidence: Confidence;
    }[];
  }[];
  watchSectors: {
    name: string;
    risk: string;
    examples: string[];
  }[];
  scenarios: {
    type: ScenarioType;
    condition: string;
    expectedSectors: string[];
    note: string;
  }[];
  swingStrategy: {
    stance: string;
    targets: string[];
    conditions: string[];
    stopLoss: string[];
    takeProfit: string[];
    eventsToWatch: string[];
  };
  changesFromPrevious: string[];
  disclaimer: string;
};

export const marketAnalyses: MarketAnalysis[] = [
  {
    marketSummary: {
      title: '日本株市場分析ダッシュボード',
      date: '2026-05-20',
      overview:
        '大型株を中心に底堅さが見られる一方、グロース市場は選別色が強い状態です。為替と金利の変化を確認しながら、強いセクターを慎重に見ていきます。',
    },
    indicators: [
      {
        name: '日経平均',
        value: 'やや強含み',
        trend: '上昇',
        note: '大型株への資金流入が続くかを確認します。',
      },
      {
        name: 'TOPIX',
        value: '底堅い',
        trend: '横ばい',
        note: '銀行、商社、内需株の広がりを見ます。',
      },
      {
        name: 'ドル円',
        value: '円安寄り',
        trend: '上昇',
        note: '輸出関連には追い風ですが、急変には注意します。',
      },
      {
        name: 'グロース市場',
        value: '選別色が強い',
        trend: '低下',
        note: '金利や決算内容に反応しやすい状況です。',
      },
    ],
    sectorFlows: [
      {
        category: '現在資金が流入しているセクター',
        sectors: [
          {
            name: '半導体・電子部品',
            reason: 'AI関連需要や設備投資への期待から、値動きが出やすい状態です。',
            examples: ['半導体製造装置', '電子部品', '素材'],
            confidence: '高',
          },
          {
            name: '銀行・保険',
            reason: '金利上昇期待が意識される局面では、金融株が見直されやすいです。',
            examples: ['メガバンク', '地銀', '損保'],
            confidence: '中',
          },
        ],
      },
      {
        category: '今後1カ月で資金流入が期待されるセクター',
        sectors: [
          {
            name: '防衛・インフラ',
            reason: '政策テーマや公共投資への注目が高まると、関連銘柄が物色される可能性があります。',
            examples: ['防衛関連', '建設', '電力設備'],
            confidence: '中',
          },
          {
            name: '高配当・バリュー',
            reason: '相場が不安定な場合、配当利回りや割安感を重視する資金が入りやすいです。',
            examples: ['商社', '通信', '資源'],
            confidence: '中',
          },
        ],
      },
    ],
    watchSectors: [
      {
        name: '赤字グロース',
        risk: '金利上昇や決算失望に弱く、短期で値動きが大きくなる可能性があります。',
        examples: ['バイオ', 'SaaS', '新興小型株'],
      },
      {
        name: '円高に弱い輸出株',
        risk: '為替が円高方向に急変した場合、業績期待が修正される可能性があります。',
        examples: ['自動車', '機械', '精密機器'],
      },
    ],
    scenarios: [
      {
        type: '強気',
        condition: '日経平均が高値圏を維持し、売買代金も増加する場合',
        expectedSectors: ['半導体', '機械', '商社'],
        note: 'リスク許容度が高まり、景気敏感株やテーマ株に資金が向かう可能性があります。',
      },
      {
        type: '中立',
        condition: '指数は横ばいだが、セクターごとの強弱が続く場合',
        expectedSectors: ['高配当', '内需', 'ディフェンシブ'],
        note: '個別材料や決算内容を確認しながら、過度な集中を避けます。',
      },
      {
        type: '弱気',
        condition: '指数が支持線を割り込み、円高や金利上昇が重なる場合',
        expectedSectors: ['現金比率', 'ディフェンシブ', '短期監視'],
        note: '新規エントリーを急がず、損失管理とポジション縮小を優先して考えます。',
      },
    ],
    swingStrategy: {
      stance: '指数が崩れない範囲で、強いセクターの押し目を慎重に確認する',
      targets: ['半導体関連', '銀行・保険', '高配当バリュー株'],
      conditions: [
        '出来高を伴って直近高値を更新する',
        '決算や材料の内容が悪化していない',
        '指数全体が大きく崩れていない',
      ],
      stopLoss: ['直近安値を明確に割り込む', '想定と違う悪材料が出る'],
      takeProfit: ['短期で急騰した場合は一部利益確定を検討', 'イベント前にポジションを軽くする'],
      eventsToWatch: ['日銀金融政策決定会合', '米国雇用統計', '主要企業の決算発表', '為替の急変'],
    },
    changesFromPrevious: [
      '半導体関連の確信度を「高」に引き上げました。',
      'グロース市場は選別色が強いため、警戒セクターに赤字グロースを残しています。',
      'イベント前のポジション調整を利確目安に追加しました。',
    ],
    disclaimer:
      'このサイトは情報提供目的で作成した個人用の分析整理ツールです。掲載内容は投資助言ではありません。最終的な投資判断は、ご自身の責任で行ってください。',
  },
  {
    marketSummary: {
      title: '日本株市場分析ダッシュボード',
      date: '2026-05-13',
      overview:
        '指数は方向感を探る展開で、内需株と高配当株に比較的安定した資金が入りやすい状態です。決算発表の内容によって個別株の強弱が出やすくなっています。',
    },
    indicators: [
      {
        name: '日経平均',
        value: '方向感待ち',
        trend: '横ばい',
        note: '決算反応を見ながら上値の重さを確認します。',
      },
      {
        name: 'TOPIX',
        value: '底堅い',
        trend: '横ばい',
        note: 'バリュー株と金融株の支えがあるかを見ます。',
      },
      {
        name: 'ドル円',
        value: '高止まり',
        trend: '横ばい',
        note: '急な円高転換がないかを確認します。',
      },
      {
        name: 'グロース市場',
        value: '弱含み',
        trend: '低下',
        note: '金利上昇に弱い銘柄は慎重に見ます。',
      },
    ],
    sectorFlows: [
      {
        category: '現在資金が流入しているセクター',
        sectors: [
          {
            name: '高配当・バリュー',
            reason: '相場の方向感が弱い局面で、安定配当を重視する資金が入りやすいです。',
            examples: ['通信', '商社', '資源'],
            confidence: '中',
          },
          {
            name: '銀行',
            reason: '金利上昇期待が続く場合、収益改善期待が意識されます。',
            examples: ['メガバンク', '地銀'],
            confidence: '中',
          },
        ],
      },
      {
        category: '今後1カ月で資金流入が期待されるセクター',
        sectors: [
          {
            name: '半導体・電子部品',
            reason: '決算通過後に見通しが確認されると、再び物色される可能性があります。',
            examples: ['半導体製造装置', '電子部品'],
            confidence: '中',
          },
          {
            name: '内需・小売',
            reason: 'インバウンドや消費関連の材料が出ると注目されやすいです。',
            examples: ['小売', '外食', '旅行'],
            confidence: '低',
          },
        ],
      },
    ],
    watchSectors: [
      {
        name: '赤字グロース',
        risk: '資金調達コストや決算内容への警戒で売られやすい可能性があります。',
        examples: ['バイオ', 'SaaS'],
      },
      {
        name: '材料出尽くし銘柄',
        risk: '決算後に期待が一巡すると、短期的な利益確定が出る可能性があります。',
        examples: ['好決算急騰株', 'テーマ株'],
      },
    ],
    scenarios: [
      {
        type: '強気',
        condition: '決算通過後に指数が切り返し、売買代金が増える場合',
        expectedSectors: ['半導体', '銀行', '商社'],
        note: '大型株中心にリスクを取りやすい流れへ戻る可能性があります。',
      },
      {
        type: '中立',
        condition: '指数が狭いレンジで推移する場合',
        expectedSectors: ['高配当', '通信', '内需'],
        note: '急いで方向を決めず、個別の強弱を確認します。',
      },
      {
        type: '弱気',
        condition: '円高転換や米国株安で指数が下落する場合',
        expectedSectors: ['現金比率', 'ディフェンシブ'],
        note: '短期売買は控えめにし、損失管理を優先して考えます。',
      },
    ],
    swingStrategy: {
      stance: '決算通過銘柄を中心に、無理な追いかけを避けて監視する',
      targets: ['高配当株', '銀行株', '決算通過後の半導体関連'],
      conditions: ['決算後の売りが落ち着く', '出来高が細らずに下値を切り上げる', '指数がレンジ下限を割らない'],
      stopLoss: ['決算後安値を割り込む', '指数がレンジ下限を下抜ける'],
      takeProfit: ['決算後の急騰時は一部利益確定を検討', '上値抵抗線に近づいたら欲張りすぎない'],
      eventsToWatch: ['主要企業の決算発表', '米国CPI', '為替の急変', '長期金利の動き'],
    },
    changesFromPrevious: ['この日はサンプル上の最初の分析日のため、前回からの変化点はありません。'],
    disclaimer:
      'このサイトは情報提供目的で作成した個人用の分析整理ツールです。掲載内容は投資助言ではありません。最終的な投資判断は、ご自身の責任で行ってください。',
  },
];
