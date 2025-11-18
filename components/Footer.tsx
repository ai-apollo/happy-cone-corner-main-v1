export default function Footer() {
  return (
    <footer className="bg-brown-900 text-beige-100 py-8 px-6">
      <div className="max-w-[1280px] mx-auto space-y-6">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-beige-50 mb-2">
            AIと仕組みづくり
          </h2>
          <p className="text-beige-300 text-sm leading-relaxed">
            AIは2乗させる。SNSとAIを掛け合わせた新しい価値創造のプラットフォーム。
          </p>
        </div>

        {/* Contact */}
        <div id="contact">
          <h3 className="font-semibold text-beige-50 mb-1 text-sm">お問い合わせ</h3>
          <a
            href="mailto:support@aischool-idea.com"
            className="text-beige-300 hover:text-beige-50 transition-colors text-sm underline-offset-4 hover:underline"
          >
            support@aischool-idea.com
          </a>
        </div>
      </div>
    </footer>
  )
}
