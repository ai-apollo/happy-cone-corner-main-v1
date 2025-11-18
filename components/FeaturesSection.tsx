export default function FeaturesSection() {
  const features = [
    {
      icon: '🎯',
      title: 'ターゲット分析',
      description: 'AIがSNSデータを分析し、最適なターゲット層を自動で特定します。',
    },
    {
      icon: '✍️',
      title: 'コンテンツ生成',
      description: '魅力的な投稿文やビジュアルを、AIが自動で生成・提案します。',
    },
    {
      icon: '📊',
      title: 'パフォーマンス分析',
      description: 'リアルタイムでエンゲージメントを分析し、改善提案を行います。',
    },
    {
      icon: '⏰',
      title: '最適な投稿タイミング',
      description: 'AIが最もエンゲージメントの高い時間帯を学習・提案します。',
    },
    {
      icon: '🤖',
      title: '自動応答システム',
      description: 'フォロワーからのメッセージに、AIが自然な言葉で自動応答します。',
    },
    {
      icon: '📈',
      title: '成長予測',
      description: '過去のデータから未来の成長を予測し、戦略を最適化します。',
    },
  ]

  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-brown-100 text-brown-800 rounded-full text-sm font-medium uppercase tracking-wide">
            Features
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900">
            1スクロールで分かる<br />
            「できること」一覧
          </h2>
          <p className="text-lg text-brown-700 max-w-2xl mx-auto">
            AI²があなたのビジネスに提供する、6つの主要機能をご紹介します。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-beige-200"
            >
              <div className="w-16 h-16 bg-brown-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brown-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-brown-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
