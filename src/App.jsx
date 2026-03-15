import React, { useState, useEffect } from 'react';
import {
  Menu, X, ChevronRight, Monitor, ShieldCheck, Cloud,
  Users, BarChart3, Mail, ExternalLink, ArrowRight, CheckCircle2
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const サービス一覧 = [
    {
      タイトル: "金融システム開発",
      内容: "銀行や保険、証券など、止まることが許されない社会インフラを支える強固なシステムを構築します。",
      アイコン: <ShieldCheck className="w-10 h-10 text-blue-500" />
    },
    {
      タイトル: "企業向けソリューション",
      内容: "最新のIT技術を駆使し、企業の業務効率化や競争力を高めるための最適な仕組みを提供します。",
      アイコン: <Monitor className="w-10 h-10 text-blue-500" />
    },
    {
      タイトル: "クラウド活用支援",
      内容: "場所を選ばない働き方や、変化に強いビジネス基盤をクラウド技術によって実現します。",
      アイコン: <Cloud className="w-10 h-10 text-blue-500" />
    },
    {
      タイトル: "データ分析・AI導入",
      内容: "蓄積されたデータをAIで分析し、未来の予測や意思決定をサポートする仕組みを作ります。",
      アイコン: <BarChart3 className="w-10 h-10 text-blue-500" />
    }
  ];

  const お知らせ = [
    { 日付: "2024.05.20", 区分: "経営", タイトル: "最新の決算説明資料を公開しました" },
    { 日付: "2024.05.15", 区分: "サービス", タイトル: "新しいシステム開発支援の提供を開始しました" },
    { 日付: "2024.05.01", 区分: "重要", タイトル: "働き方改革に伴う夏季期間の対応について" }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100">
      {/* ナビゲーション */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className={`text-2xl font-black tracking-tighter transition-colors duration-500 ${scrolled ? 'text-blue-700' : 'text-white'}`}>
                TDC SOFT
              </span>
              <span className={`text-[10px] font-bold tracking-[0.2em] -mt-1 ${scrolled ? 'text-slate-400' : 'text-blue-200'}`}>
                TDCソフト株式会社
              </span>
            </div>

            {/* デスクトップメニュー */}
            <div className="hidden lg:flex space-x-10 items-center">
              {['事業について', '技術紹介', '開発実績', '採用情報', '会社概要'].map((項目) => (
                <a key={項目} href="#" className={`text-sm font-bold hover:text-blue-500 transition-all relative group ${scrolled ? 'text-slate-700' : 'text-white'}`}>
                  {項目}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                </a>
              ))}
              <button className="bg-blue-600 text-white px-7 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 transition-all active:scale-95">
                お問い合わせ
              </button>
            </div>

            {/* モバイル用ボタン */}
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={scrolled ? 'text-slate-900' : 'text-white'}>
                {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
              </button>
            </div>
          </div>
        </div>

        {/* モバイルメニュー */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white fixed inset-0 z-40 flex flex-col pt-24 px-8 space-y-6 animate-in fade-in slide-in-from-right">
            {['事業について', '技術紹介', '開発実績', '採用情報', '会社概要'].map((項目) => (
              <a key={項目} href="#" className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4">{項目}</a>
            ))}
            <button className="bg-blue-600 text-white py-4 rounded-xl font-black text-lg shadow-xl">お問い合わせ</button>
          </div>
        )}
      </nav>

      {/* メインビジュアル */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* 背景画像とオーバーレイ */}
        <div className="absolute inset-0 z-0 scale-105 animate-pulse-slow">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000"
            alt="テクノロジー背景"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-slate-900/80 to-transparent shadow-inner" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4">
              <span className="text-blue-300 text-xs font-bold tracking-widest">次世代ITソリューション</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] mb-8 drop-shadow-2xl animate-in fade-in slide-in-from-left-8 duration-700">
              技術の先へ、<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">期待を超えて。</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-300 mb-12 leading-relaxed max-w-2xl animate-in fade-in slide-in-from-left-12 duration-1000">
              私たちは、確かな技術力と柔軟な発想で、<br className="hidden md:block" />
              ビジネスの可能性を切り拓くパートナーです。
            </p>
            <div className="flex flex-wrap gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              <button className="bg-white text-blue-900 px-10 py-4 rounded-xl font-black text-lg hover:bg-blue-50 transition-all flex items-center group shadow-2xl">
                詳しく知る
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="bg-transparent text-white border-2 border-white/40 px-10 py-4 rounded-xl font-black text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
                資料を見る
              </button>
            </div>
          </div>
        </div>

        {/* 装飾的なスクロールバー */}
        <div className="absolute right-12 bottom-12 hidden lg:flex flex-col items-center space-y-4">
          <span className="text-white/40 text-[10px] font-bold vertical-text tracking-[0.5em] uppercase">Scroll</span>
          <div className="w-px h-24 bg-gradient-to-b from-blue-500 to-transparent"></div>
        </div>
      </section>

      {/* 事業紹介セクション */}
      <section className="py-32 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 space-y-6 md:space-y-0">
            <div>
              <p className="text-blue-600 font-black tracking-widest text-sm mb-4">OUR BUSINESS</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900">
                価値を創る、<br className="md:hidden" />4つの専門領域
              </h2>
            </div>
            <p className="text-slate-500 font-medium md:max-w-md">
              長年培ってきた経験と最新のテクノロジーを融合させ、多角的な視点からお客様の課題を解決します。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {サービス一覧.map((サービス, index) => (
              <div key={index} className="group relative p-10 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700">
                  {サービス.アイコン}
                </div>
                <div className="relative z-10">
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                    {サービス.アイコン}
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-slate-800 group-hover:text-blue-600 transition-colors">{サービス.タイトル}</h3>
                  <p className="text-slate-500 leading-relaxed font-medium">
                    {サービス.内容}
                  </p>
                  <div className="mt-8 flex items-center font-black text-blue-600 group-hover:translate-x-2 transition-transform">
                    詳細を見る <ChevronRight className="ml-1 w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DX推進セクション */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 shadow-2xl">
            {/* 背景装飾 */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>

            <div className="lg:w-1/2 relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-snug">
                未来への変革を、<br />
                確かな歩みに変える。
              </h2>
              <div className="space-y-8">
                {[
                  { 題: "柔軟な開発体制", 説: "アジャイル開発による迅速な価値提供を実現します。" },
                  { 題: "高度な専門性", 説: "各分野のエキスパートが最適な技術選定をサポートします。" },
                  { 題: "伴走型サポート", 説: "導入して終わりではなく、共に成長し続ける関係を築きます。" }
                ].map((点, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1 text-emerald-400">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-black text-lg mb-1">{点.題}</h4>
                      <p className="text-slate-400 font-medium text-sm leading-relaxed">{点.説}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 w-full aspect-square relative flex items-center justify-center">
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-700">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
                  alt="技術イメージ"
                  className="w-full h-full object-cover grayscale-[0.2]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10">
                  <p className="text-white font-black text-3xl">先進技術への挑戦</p>
                  <p className="text-blue-400 font-bold">常識を塗り替えるエンジニアリング</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* お知らせセクション */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between mb-16">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-1.5 bg-blue-600"></div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">お知らせ</h2>
            </div>
            <a href="#" className="hidden md:flex items-center font-black text-blue-600 hover:opacity-70 transition-opacity">
              すべて見る <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>

          <div className="space-y-0">
            {お知らせ.map((記事, index) => (
              <div key={index} className="group py-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center hover:bg-slate-50 transition-all px-4 -mx-4 rounded-xl cursor-pointer">
                <div className="flex items-center space-x-6 mb-3 md:mb-0 md:w-72">
                  <span className="text-slate-400 font-bold text-sm">{記事.日付}</span>
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    記事.区分 === '重要' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {記事.区分}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors flex-grow leading-tight">
                  {記事.タイトル}
                </h3>
                <ChevronRight className="hidden md:block text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={24} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 採用バナー */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden group shadow-3xl shadow-blue-900/20">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000"
              alt="チーム"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply transition-colors group-hover:bg-blue-800/80"></div>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center text-center py-24 px-8">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
              世界をより良くする、<br />その挑戦を共に。
            </h2>
            <p className="text-blue-100 text-lg md:text-xl mb-12 max-w-2xl font-medium opacity-80">
              あなたの技術と情熱が、誰かの未来を創る。TDCソフトでは、新しい可能性に挑戦し続ける仲間を求めています。
            </p>
            <button className="bg-white text-blue-900 px-12 py-5 rounded-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-black/30">
              採用情報を見る
            </button>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="bg-slate-900 text-white pt-32 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <span className="text-3xl font-black tracking-tighter text-white mb-6 block">TDC SOFT</span>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">
                〒151-0053<br />
                東京都渋谷区代々木3-22-7<br />
                新宿サンパークビル
              </p>
              <div className="flex space-x-4">
                {[Users, Mail, ExternalLink].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                    <Icon size={20} />
                  </div>
                ))}
              </div>
            </div>

            {[
              { 題: "事業領域", 項: ["金融ITソリューション", "法人ITソリューション", "公共ITソリューション", "DX・テクノロジー"] },
              { 題: "会社情報", 項: ["会社案内", "経営理念・ビジョン", "株主・投資家情報", "サステナビリティ"] },
              { 題: "サポート", 項: ["お問い合わせ", "よくあるご質問", "サイトポリシー", "個人情報保護方針"] }
            ].map((セクション, i) => (
              <div key={i}>
                <h4 className="text-lg font-black mb-8 border-b border-blue-500 pb-2 inline-block">{セクション.題}</h4>
                <ul className="space-y-4 text-slate-400 font-medium">
                  {セクション.項.map((項目) => (
                    <li key={項目}><a href="#" className="hover:text-blue-400 transition-colors">{項目}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <p className="text-slate-500 text-xs font-bold tracking-widest uppercase">
              &copy; 2024 TDC SOFT Inc. All Rights Reserved.
            </p>
            <div className="flex space-x-8 text-[10px] font-black text-slate-500 uppercase tracking-widest">
              <a href="#" className="hover:text-blue-400 transition-colors">日本語</a>
              <span className="opacity-20">|</span>
              <a href="#" className="hover:text-blue-400 transition-colors">ENGLISH</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
