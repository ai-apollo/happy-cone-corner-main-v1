'use client'

import { useState } from 'react'

// 動画データの型定義
interface Video {
  id: string
  title: string
  description: string
  videoUrl: string
  icon: string
}

export default function VideosSection() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  // 動画データ配列（YouTube動画リンク）
  const videos: Video[] = [
    {
      id: 'graph',
      title: '簡単グラフ共有デモ',
      description: 'SNSの数値レポートや売上グラフなど、リンクをドキュメントに貼るだけで、チーム全員が同じ情報を即共有できます。\n修正後はそのままリアルタイムに反映されるので、最新の状況を見ながら仕事を進めることができます。',
      videoUrl: 'https://www.youtube.com/embed/JilrqRL9xxg?rel=0',
      icon: '📊'
    },
    {
      id: 'analytics',
      title: 'GA分析デモ',
      description: '取得した数値を、そのまま貼り付けて指示するだけで、必要な項目を読み取り、データベースが自動生成されます。\nさらに、「次に改善すべきポイント」まで提案してくれるので、複雑な分析ができなくても、そのまま次のアクションへつなげられます。',
      videoUrl: 'https://www.youtube.com/embed/0IsNUPv4M3s?rel=0',
      icon: '🔍'
    },
    {
      id: 'line',
      title: 'LINE配信データ分析デモ',
      description: 'LINEの配信結果（開封・クリック・配信数など）をそのまま貼り付けて指示すると、\nAIが数字の意味を整理し、どこが良くてどこが改善ポイントかを自動で見える化します。\n単なる数値の羅列ではなく、読者の動きや反応の傾向まで踏まえて、\n「次に強化すべき方向性」を示してくれるため、迷わず改善に進めます。',
      videoUrl: 'https://www.youtube.com/embed/-2JUCF336gI?rel=0',
      icon: '💬'
    },
    {
      id: 'calendar',
      title: 'タスク＆カレンダー連携デモ',
      description: 'ドキュメントからそのままタスクを作成し、カレンダーにも即反映。\n予定とタスクがひとつにまとまるので、抜け漏れの心配がありません。',
      videoUrl: 'https://www.youtube.com/embed/sDLeV9i7ETA?rel=0',
      icon: '📅'
    }
  ]

  // カードクリック時の処理
  const handleCardClick = (video: Video) => {
    setSelectedVideo(video)
    setIsOpen(true)
  }

  // モーダルを閉じる処理
  const handleClose = () => {
    setIsOpen(false)
    setSelectedVideo(null)
  }

  return (
    <section id="videos" className="py-16 md:py-24 px-6 bg-gradient-to-b from-beige-50 to-beige-100">
      <div className="max-w-container mx-auto">
        {/* セクションヘッダー */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-brown-100 text-brown-800 rounded-full text-sm font-medium uppercase tracking-wide">
            Videos
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brown-900">
            動画で機能をチェック
          </h2>
          <p className="text-lg text-brown-700 max-w-2xl mx-auto">
            気になる項目をクリックすると、その動画が再生されます。
          </p>
        </div>

        {/* 動画カードグリッド（2x2） */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video) => {
            // YouTube動画IDを抽出
            const videoId = video.videoUrl.split('/embed/')[1]?.split('?')[0]
            const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`

            return (
              <div
                key={video.id}
                onClick={() => handleCardClick(video)}
                className="rounded-3xl bg-white shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer group border border-beige-200"
              >
                {/* サムネイル画像 */}
                <div className="relative aspect-video bg-gray-200 overflow-hidden">
                  <img
                    src={thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* 再生ボタンオーバーレイ */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-brown-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  {/* アイコンバッジ */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/95 rounded-xl flex items-center justify-center text-2xl shadow-lg">
                    {video.icon}
                  </div>
                </div>

                {/* カード下部 */}
                <div className="p-6">
                  {/* タイトル */}
                  <h3 className="text-xl font-bold text-brown-900 mb-2">
                    {video.title}
                  </h3>

                  {/* 説明文 */}
                  <p className="text-brown-700 leading-relaxed text-sm whitespace-pre-line">
                    {video.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 動画モーダル */}
      {isOpen && selectedVideo && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={handleClose}
        >
          <div
            className="w-full max-w-4xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 閉じるボタン */}
            <button
              onClick={handleClose}
              className="absolute -top-12 right-0 text-white hover:text-beige-200 transition-colors"
              aria-label="閉じる"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* 動画コンテナ（16:9アスペクト比） */}
            <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={selectedVideo.videoUrl}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* 動画タイトル表示 */}
            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-white">{selectedVideo.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
