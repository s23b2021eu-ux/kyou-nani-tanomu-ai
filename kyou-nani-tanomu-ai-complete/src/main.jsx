import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { RefreshCw, Utensils, History, Sparkles } from 'lucide-react';
import './style.css';

const menus = {
  和食: ['唐揚げ定食', '焼き魚定食', '親子丼', 'カツ丼', '豚汁定食', '牛丼', '天ぷらそば'],
  洋食: ['ハンバーグセット', 'オムライス', 'ナポリタン', 'チキンステーキ', 'カレーライス', 'ドリア'],
  中華: ['麻婆豆腐定食', 'チャーハン餃子セット', '担々麺', '回鍋肉定食', '天津飯', 'ラーメン半チャーハン'],
  カフェ: ['サンドイッチセット', 'パスタランチ', 'キッシュプレート', 'ロコモコ', 'パンケーキ', 'スープセット'],
  何でもOK: ['唐揚げ定食', 'ハンバーグセット', '麻婆豆腐定食', 'オムライス', 'カレーライス', 'ラーメン半チャーハン', 'サンドイッチセット']
};

function pick(list, avoid='') {
  const filtered = list.filter(x => !avoid || !x.includes(avoid));
  const arr = filtered.length ? filtered : list;
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeReason(mood, budget, who, avoid) {
  const parts = [];
  if (mood.includes('がっつり')) parts.push('しっかり食べたい気分に合うボリューム重視');
  if (mood.includes('軽め')) parts.push('重すぎず食べやすい内容');
  if (mood.includes('疲れ')) parts.push('迷わず満足しやすい定番寄り');
  if (budget) parts.push(`予算${budget}円くらいでも選びやすい`);
  if (who) parts.push(`${who}でも頼みやすい`);
  if (avoid) parts.push(`${avoid}を避けて選択`);
  return parts.length ? parts.join('。') + '。' : '条件のバランスがよく、今の注文として選びやすいです。';
}

function App() {
  const [genre, setGenre] = useState('何でもOK');
  const [mood, setMood] = useState('がっつり');
  const [budget, setBudget] = useState('1000');
  const [avoid, setAvoid] = useState('');
  const [who, setWho] = useState('一人');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const candidates = useMemo(() => menus[genre] || menus['何でもOK'], [genre]);

  const propose = () => {
    const main = pick(candidates, avoid);
    const side = pick(['味噌汁', 'サラダ', 'スープ', '小鉢', 'ドリンク', 'デザート'], avoid);
    const next = { main, side, reason: makeReason(mood, budget, who, avoid), time: new Date().toLocaleTimeString('ja-JP', {hour:'2-digit', minute:'2-digit'}) };
    setResult(next);
    setHistory(h => [next, ...h].slice(0, 5));
  };

  return <main className="app">
    <section className="hero">
      <div><p className="label">AIメニュー即決コンシェルジュ v6</p><h1>今日なに頼む？ AI</h1><p>気分・予算・苦手なものを入れるだけで、今のお店に合う注文セットを提案します。</p></div>
      <span className="badge">第10回 v6 改善版</span>
    </section>

    <section className="card">
      <h2><Utensils size={22}/> 注文条件</h2>
      <div className="grid">
        <label>お店のジャンル<select value={genre} onChange={e=>setGenre(e.target.value)}>{Object.keys(menus).map(g=><option key={g}>{g}</option>)}</select></label>
        <label>今の気分<select value={mood} onChange={e=>setMood(e.target.value)}><option>がっつり</option><option>軽め</option><option>疲れている</option><option>迷っている</option></select></label>
        <label>予算<input value={budget} onChange={e=>setBudget(e.target.value)} placeholder="1000" /></label>
        <label>一緒にいる人<input value={who} onChange={e=>setWho(e.target.value)} placeholder="一人 / 友達" /></label>
        <label className="wide">苦手・避けたいもの<input value={avoid} onChange={e=>setAvoid(e.target.value)} placeholder="例：辛い、魚、肉" /></label>
      </div>
      <button onClick={propose}><Sparkles size={18}/> AIに提案してもらう</button>
    </section>

    {result && <section className="card result">
      <h2>おすすめ注文</h2>
      <h3>{result.main}</h3>
      <p>セット候補：{result.side}</p>
      <p className="reason">理由：{result.reason}</p>
      <button className="sub" onClick={propose}><RefreshCw size={18}/> 同じ条件で再提案</button>
    </section>}

    <section className="card">
      <h2><History size={22}/> 提案履歴</h2>
      {history.length===0 ? <p className="muted">まだ履歴はありません。</p> : history.map((h,i)=><div className="hist" key={i}><b>{h.main}</b><span>{h.time}</span></div>)}
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
