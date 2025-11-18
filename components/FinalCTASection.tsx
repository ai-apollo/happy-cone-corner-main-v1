export default function FinalCTASection() {
  return (
    <section id="contact" className="relative py-20 px-6 bg-gradient-to-b from-beige-100 to-beige-50 overflow-hidden">
      {/* 背景の装飾的な円 */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-brown-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-brown-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-beige-300/30 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="max-w-container mx-auto relative z-10">
        <div className="text-center space-y-8 max-w-3xl mx-auto">
          <div className="inline-block">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900 relative">
              次のステップをご希望の方へ
              {/* 下線アニメーション */}
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-brown-200 via-brown-300 to-brown-200 rounded-full animate-pulse"></div>
            </h2>
          </div>

          <p className="text-lg md:text-xl text-brown-700 leading-relaxed">
            あなたの状況に合わせて、<br className="hidden md:block" />
            どの仕組み化から着手すべきか、最短ルートをご案内します。
          </p>

          <div className="pt-8">
            <p className="text-xl md:text-2xl font-bold text-brown-900 mb-4">
              メール相談はコチラ
            </p>
            <a
              href="mailto:support@aischool-idea.com"
              className="inline-flex items-center gap-3 text-brown-700 hover:text-brown-900 transition-all duration-300 font-medium group"
            >
              <span className="text-3xl md:text-4xl font-black inline-block animate-[slide_1.5s_ease-in-out_infinite] group-hover:translate-x-4">→</span>
              <span className="text-xl md:text-2xl lg:text-3xl underline underline-offset-4">support@aischool-idea.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
