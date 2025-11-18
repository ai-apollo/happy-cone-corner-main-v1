import { PageSection, SectionTitle } from '@/components/PageSection'

export default function PricingSection() {
  return (
    <PageSection id="pricing">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <SectionTitle label="PRICING" title="導入プラン" align="center" />
        <p className="mb-10 text-center text-sm md:text-base text-brown-600">
          まずは「試す」前提で始められるように、シンプルな2つのプランをご用意しました。
          いずれもオンラインコンサルティング（1回あたり2時間）が含まれます。
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {/* プランA：月2.5万 / コンサル2回 */}
          <div className="flex flex-col rounded-3xl bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
            <h3 className="mb-2 text-lg font-semibold text-brown-800">
              ベーシックプラン
            </h3>
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-brown-400 uppercase">
              月2回コンサル × 各2時間
            </p>

            <div className="mb-4 flex items-baseline gap-2">
              <p className="text-3xl font-bold text-brown-900">¥25,000</p>
              <p className="text-sm text-brown-500">/ 月（税込）</p>
            </div>

            <ul className="mb-6 space-y-2 text-sm text-brown-700">
              <li>・月2回（各2時間）のオンラインコンサル</li>
              <li>・SNS / タスク / データベース設計の伴走支援</li>
              <li>・AI×DBの仕組み化の「核」を2〜3テーマまで構築</li>
              <li>・チャットでの軽い質問サポート</li>
            </ul>

            <button className="mt-auto inline-flex items-center justify-center rounded-full bg-brown-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brown-800 transition">
              このプランで相談する
            </button>
          </div>

          {/* プランB：月1.25万 / コンサル1回 */}
          <div className="flex flex-col rounded-3xl bg-[#fdf6ee] p-8 shadow-[0_18px_45px_rgba(15,23,42,0.04)]">
            <h3 className="mb-2 text-lg font-semibold text-brown-800">
              ライトプラン
            </h3>
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-brown-400 uppercase">
              月1回コンサル × 2時間
            </p>

            <div className="mb-4 flex items-baseline gap-2">
              <p className="text-3xl font-bold text-brown-900">¥12,500</p>
              <p className="text-sm text-brown-500">/ 月（税込）</p>
            </div>

            <ul className="mb-6 space-y-2 text-sm text-brown-700">
              <li>・月1回（2時間）のオンラインコンサル</li>
              <li>・まずは1〜2テーマに絞ってAI×DBを導入</li>
              <li>・既存フローの整理と「どこから自動化するか」の整理</li>
              <li>・次月以降、ベーシックプランへの変更も可能</li>
            </ul>

            <button className="mt-auto inline-flex items-center justify-center rounded-full border border-brown-400 px-5 py-3 text-sm font-semibold text-brown-800 hover:bg-brown-50 transition">
              このプランで相談する
            </button>
          </div>
        </div>
      </div>
    </PageSection>
  )
}
