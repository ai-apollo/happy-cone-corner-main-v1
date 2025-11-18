export default function DemoSection() {
  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-[#fbf5ee] py-16 sm:py-24"
    >
      {/* Background Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#dde3eb_1px,transparent_0)] [background-size:32px_32px] opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Title Section */}
        <header className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            AI ×「　」× DB の仕組み化で、あなたの "面倒" を自然に手放しませんか？
          </h2>
          <p className="text-base sm:text-lg text-gray-900 leading-relaxed font-bold">
            タスク管理・データベース作成・データの分析や評価など、<br className="hidden sm:inline" />
            多くの「もう少し楽になれば」という作業が、AI×DBで自然に仕組み化されていきます。
          </p>
        </header>

        {/* Cards + Bubble Layout */}
        <div className="flex flex-col items-center gap-8 sm:gap-10 lg:flex-row lg:items-stretch lg:justify-between">
          {/* Card 1 */}
          <div className="w-full max-w-md rounded-3xl bg-white/95 shadow-[0_18px_45px_rgba(15,23,42,0.12)] px-8 py-10">
            <h3 className="text-xl font-semibold text-slate-900 mb-3 text-center">
              活用したいデータを「貼る」だけ
            </h3>
          </div>

          {/* Plus Sign */}
          <div className="flex items-center justify-center lg:self-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c6d9eb] text-lg font-semibold text-slate-800 shadow-sm">
              +
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full max-w-md rounded-3xl bg-white/95 shadow-[0_18px_45px_rgba(15,23,42,0.12)] px-8 py-10">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              AIが流れをつくり<br />作業をまとめて整える
            </h3>
          </div>

          {/* Equals Sign + Result Bubble */}
          <div className="flex flex-col items-center gap-4 lg:gap-6 lg:flex-row">
            <div className="flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c6d9eb] text-lg font-semibold text-slate-800 shadow-sm">
                =
              </div>
            </div>

            <div className="inline-flex flex-col justify-center rounded-[999px] bg-gradient-to-br from-[#243b53] to-[#4b6b8a] px-12 py-10 text-center shadow-[0_20px_45px_rgba(15,23,42,0.32)] min-w-[280px] md:min-w-[360px]">
              <p className="text-xl sm:text-2xl font-semibold text-white leading-relaxed">
                「本当にやりたいこと」に<br />集中できる
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
