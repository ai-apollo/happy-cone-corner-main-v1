export default function BeforeAfterSection() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-beige-50 to-beige-100">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-8 space-y-6">
          <h2 className="text-lg font-semibold text-brown-800">
            「SNS配信を仕組化」したら...? 実際の変化を見てみましょう
          </h2>

          {/* 下矢印アニメーション */}
          <div className="flex justify-center gap-4">
            <svg className="w-8 h-8 text-brown-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            <svg className="w-8 h-8 text-brown-600 animate-bounce" style={{animationDelay: '0.2s'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Before Card */}
          <div className="bg-beige-200 rounded-2xl p-8 shadow-lg border border-beige-300">
            <div className="inline-block px-4 py-2 bg-beige-300 text-brown-800 rounded-full text-sm font-bold mb-6">
              Before
            </div>

            <h3 className="text-2xl font-bold text-brown-900 mb-6">
              導入前の課題
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-2xl">😓</span>
                <div>
                  <p className="font-medium text-brown-900">投稿ネタが尽きる</p>
                  <p className="text-brown-700 text-sm">毎日の投稿内容を考えるのに時間がかかる</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">📉</span>
                <div>
                  <p className="font-medium text-brown-900">エンゲージメント低下</p>
                  <p className="text-brown-700 text-sm">フォロワーの反応が薄く、効果が見えない</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">⏰</span>
                <div>
                  <p className="font-medium text-brown-900">時間がかかる</p>
                  <p className="text-brown-700 text-sm">SNS運用だけで1日2〜3時間も消費</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">❓</span>
                <div>
                  <p className="font-medium text-brown-900">戦略が不明確</p>
                  <p className="text-brown-700 text-sm">何が効果的かわからず、試行錯誤の繰り返し</p>
                </div>
              </li>
            </ul>
          </div>

          {/* After Card */}
          <div className="bg-gradient-to-br from-brown-700 to-brown-800 rounded-2xl p-8 shadow-2xl border border-brown-600">
            <div className="inline-block px-4 py-2 bg-beige-100 text-brown-900 rounded-full text-sm font-bold mb-6">
              After
            </div>

            <h3 className="text-2xl font-bold text-beige-50 mb-6">
              導入後の成果
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-2xl">✨</span>
                <div>
                  <p className="font-medium text-beige-50">アイデアが無限に</p>
                  <p className="text-beige-200 text-sm">AIが常に新鮮なコンテンツを提案</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">📈</span>
                <div>
                  <p className="font-medium text-beige-50">エンゲージメント3倍増</p>
                  <p className="text-beige-200 text-sm">AIの最適化により、反応率が大幅に向上</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <p className="font-medium text-beige-50">時間を90%削減</p>
                  <p className="text-beige-200 text-sm">自動化により、わずか15分で完了</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-medium text-beige-50">明確な戦略</p>
                  <p className="text-beige-200 text-sm">データに基づいた確実な成長パス</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
