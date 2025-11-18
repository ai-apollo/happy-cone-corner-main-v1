export default function FinalCTASection() {
  const actions = [
    {
      icon: '📅',
      title: '無料オリエン',
      description: '30分の無料相談で、あなたのビジネスに最適なAI活用法をご提案します。',
      button: '今すぐ予約',
      buttonStyle: 'bg-brown-700 text-beige-50 hover:bg-brown-800',
    },
    {
      icon: '🎥',
      title: 'デモを視聴',
      description: '実際の流れを確認する',
      button: 'デモを見る',
      buttonStyle: 'bg-brown-600 text-beige-50 hover:bg-brown-700',
    },
    {
      icon: '👥',
      title: 'コミュニティ参加',
      description: '他のユーザーと情報交換したり、最新情報をキャッチできます。',
      button: '参加する',
      buttonStyle: 'bg-brown-500 text-beige-50 hover:bg-brown-600',
    },
  ]

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-b from-beige-100 to-beige-50">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900">
            次の一歩を、<br className="md:hidden" />
            ここから始めませんか
          </h2>
          <p className="text-lg text-brown-700 max-w-2xl mx-auto">
            あなたに合った方法で、AI²の世界に飛び込んでみましょう。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actions.map((action, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg border border-beige-200 hover:shadow-xl transition-shadow"
            >
              <div className="text-6xl mb-6 text-center">{action.icon}</div>
              <h3 className="text-2xl font-bold text-brown-900 mb-4 text-center">
                {action.title}
              </h3>
              <p className="text-brown-700 mb-6 text-center leading-relaxed">
                {action.description}
              </p>
              <button
                className={`w-full py-3 rounded-lg font-medium transition-colors ${action.buttonStyle}`}
              >
                {action.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
