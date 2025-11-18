'use client'

import { useState } from 'react'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'AI²はどのようなSNSに対応していますか？',
      answer: 'Twitter（X）、Instagram、Facebook、LinkedIn、TikTokなど、主要なSNSプラットフォームに対応しています。プランによって連携可能なアカウント数が異なります。',
    },
    {
      question: '導入までにどのくらい時間がかかりますか？',
      answer: 'アカウント連携から初回投稿まで、最短5分で完了します。特別な技術知識は不要で、直感的な操作で始められます。',
    },
    {
      question: 'AIが生成したコンテンツは、そのまま投稿されますか？',
      answer: 'いいえ、AIが生成したコンテンツは提案として表示されます。最終的な投稿は必ずあなたの承認が必要です。編集も自由に行えます。',
    },
    {
      question: '契約期間の縛りはありますか？',
      answer: 'すべてのプランで月次契約が可能です。いつでも解約でき、違約金は一切かかりません。年間契約の場合は20%の割引が適用されます。',
    },
    {
      question: 'サポート体制はどうなっていますか？',
      answer: 'プランに応じて、メールサポート、チャットサポート、専属サポートをご用意しています。日本語対応で、平日9:00〜18:00に対応します。',
    },
    {
      question: 'データのセキュリティは大丈夫ですか？',
      answer: 'はい、すべてのデータは暗号化され、厳重に管理されます。ISO27001認証を取得しており、プライバシーポリシーも厳守しています。',
    },
  ]

  return (
    <section id="faq" className="py-20 px-6">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-brown-100 text-brown-800 rounded-full text-sm font-medium uppercase tracking-wide">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900">
            よくある質問
          </h2>
          <p className="text-lg text-brown-700 max-w-2xl mx-auto">
            お客様からよく寄せられる質問にお答えします。
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-beige-200 overflow-hidden"
            >
              <button
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-beige-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-brown-900 text-lg pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-brown-700 shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-brown-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
