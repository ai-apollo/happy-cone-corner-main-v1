export default function ConceptSection() {
  return (
    <section id="concept" className="pt-24 pb-20 px-6 bg-gradient-to-b from-beige-50 to-beige-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-brown-500 rotate-45"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border-2 border-brown-500 rotate-12"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 border-2 border-brown-500"></div>
        <div className="absolute bottom-40 right-1/3 w-12 h-12 border-2 border-brown-500 rotate-45"></div>
      </div>

      <div className="max-w-container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900">
            "仕組み"が成果を育て続けるステージへ
          </h2>

          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-4xl font-bold text-brown-700">AI</div>
            </div>
            <div className="text-4xl font-bold text-brown-700">×</div>
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-4xl font-bold text-brown-700">「　」</div>
            </div>
            <div className="text-4xl font-bold text-brown-700">×</div>
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="text-4xl font-bold text-brown-700">DB</div>
            </div>
          </div>

          <div className="text-lg md:text-xl text-brown-700 leading-relaxed space-y-6 pt-4">
            <p>
              毎日の業務から生まれるメモや数字、反応などをまとめて整理し、<br className="hidden md:block" />
              あなたのビジネスにあう形で「AI」と「DB」が扱いやすく整えます。
            </p>

            <p>
              ムダな手作業が減り、必要なところだけに力を使える<br className="hidden md:block" />
              "続けやすい成長ステージ"が自然とできあがります。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
