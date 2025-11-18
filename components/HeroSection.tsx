import Image from 'next/image'

export default function HeroSection() {
  return (
    <section id="top" className="relative pt-32 pb-16 bg-gradient-to-b from-[#FDFCFB] to-[#FAF8F5] overflow-hidden">
      {/* 左上のハーフトーンドット */}
      <div className="absolute -top-10 -left-10 w-64 h-64 opacity-40">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #A08968 2px, transparent 2px)',
          backgroundSize: '16px 16px',
          maskImage: 'radial-gradient(circle at top left, black, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle at top left, black, transparent 70%)'
        }}></div>
      </div>

      {/* 右下のハーフトーンドット */}
      <div className="absolute -bottom-10 -right-10 w-80 h-80 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #A08968 3px, transparent 3px)',
          backgroundSize: '20px 20px',
          maskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)'
        }}></div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* 左側：キャラクター画像 */}
        <div className="flex-shrink-0">
          <div className="relative w-[300px] md:w-[360px] lg:w-[400px]">
            <Image
              src="/character-new.png"
              alt="AIと一緒に仕組みをつくるキャラクター"
              width={800}
              height={800}
              quality={100}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
        </div>

        {/* 右側：コピー */}
        <div className="flex-1 space-y-5">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-brown-900 mb-4">
              AIは2乗させる
              <br />
              未来を創造する力
            </h1>
            <div className="w-64 md:w-96 lg:w-[500px] h-0.5 bg-brown-700"></div>
          </div>
          <p className="text-base md:text-lg lg:text-xl text-brown-900 leading-relaxed font-semibold">
            SNSとAIを掛け合わせることで、これまでにない価値を生み出します。
          </p>

          <div className="pt-2">
            <a
              href="#videos"
              className="inline-flex items-center justify-center rounded-full bg-brown-700 px-8 py-3 text-base md:text-lg font-semibold text-white shadow-[0_8px_16px_rgba(92,70,49,0.3)] hover:bg-brown-800 hover:shadow-[0_12px_24px_rgba(92,70,49,0.4)] hover:-translate-y-1 transition-all duration-300"
            >
              デモ動画を視聴する
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
