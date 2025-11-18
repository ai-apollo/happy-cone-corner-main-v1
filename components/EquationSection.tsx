// EquationSection.tsx
import { PageSection, SectionTitle } from "@/components/PageSection";

export default function EquationSection() {
  return (
    <PageSection id="equation" className="bg-[#fdf6ee]">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <SectionTitle
          label="AI × 仕組み化"
          title='AI × 仕組み化で、あなたの「面倒」を自然に手放しませんか？'
          align="center"
        />

        <p className="mb-10 text-center text-sm md:text-base text-brown-600">
          タスク管理やデータベース作成、データの分析・評価など、
          多くの「もう少し楽になれば」を、AI×DBで仕組み化していきます。
        </p>

        <div className="flex flex-col items-center gap-8 md:flex-row md:items-stretch md:justify-center">
          {/* 左カード */}
          <div className="relative flex-1">
            <div className="rounded-3xl bg-white/90 p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] flex flex-col items-center justify-center min-h-[280px]">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brown-50 text-3xl text-brown-500">
                🔗
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brown-900 text-center leading-tight">
                SNS連携・データ登録は<br />「貼るだけ」
              </h3>
            </div>
          </div>

          {/* プラス記号 */}
          <div className="flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brown-100 text-xl font-semibold text-brown-500">
              +
            </div>
          </div>

          {/* 中央カード */}
          <div className="relative flex-1">
            <div className="rounded-3xl bg-white/90 p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] flex flex-col items-center justify-center min-h-[280px]">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brown-50 text-3xl text-brown-500">
                ✨
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brown-900 text-center leading-tight">
                AIが流れをつくり、<br />作業をまとめて整える
              </h3>
            </div>
          </div>

          {/* イコール */}
          <div className="flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brown-100 text-xl font-semibold text-brown-500">
              =
            </div>
          </div>

          {/* 右のRESULTピル：横幅を広げる */}
          <div className="flex items-stretch">
            <div
              className="
                flex min-w-[230px] md:min-w-[280px] lg:min-w-[320px]
                flex-col items-center justify-center
                rounded-full bg-gradient-to-b from-[#26415b] to-[#172433]
                px-6 py-10
                text-center text-white shadow-[0_18px_45px_rgba(15,23,42,0.35)]
              "
            >
              <p className="mb-2 text-xs tracking-[0.18em] text-white/70 uppercase">
                RESULT
              </p>
              <p className="text-lg md:text-xl font-semibold leading-relaxed">
                あなたは
                <br />
                「本当にやりたいこと」
                <br />
                に集中するだけ。
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageSection>
  );
}
