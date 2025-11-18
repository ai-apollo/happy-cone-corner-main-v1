# 幾何学パターン背景デザイン仕様書

## 概要
このLPには、知的で洗練された雰囲気を演出する「幾何学パターン背景」が実装されています。

## カラースキーム

### メインカラー
- **Primary Navy**: `#0D1B3F` (深めのネイビー)
  - 知性と信頼性を表現
  - Tailwind: `navy`, `navy-500`

### アクセントカラー
- **Accent Sky**: `#4CC9F0` (知的で爽やかなライトブルー)
  - テクノロジー感と先進性を表現
  - Tailwind: `sky`, `sky-500`

### ベースカラー
- **Base**: `#F7FAFC` (ほぼ白に近いクリーンなグレー)
  - 清潔感と読みやすさを確保
  - Tailwind: `base`

## 背景デザイン構成

### レイヤー構造（下から順）

1. **ベース背景色**: `#F7FAFC`
   - クリーンで明るい基調

2. **斜めグリッド線（45度 / -45度）**
   - 色: Navy（透明度 2%）
   - サイズ: 60px × 60px
   - 目的: ダイナミックな動きと方向性

3. **水平・垂直グリッド線**
   - 色: Sky（透明度 3%）
   - サイズ: 40px × 40px
   - 目的: 整然とした構造感

4. **円弧パターン（SVG）**
   - 2つの曲線を組み合わせた波形
   - 色: Sky（透明度 8%）& Navy（透明度 5%）
   - サイズ: 100px × 100px
   - 目的: 有機的な柔らかさと流動性

5. **放射状グラデーション**
   - 2箇所に配置（20% 30% / 80% 70%）
   - サイズ: 200px, 300px
   - 目的: 奥行きと立体感

## 使用可能なクラス

### 1. デフォルト背景（bodyに自動適用）
```tsx
// 自動的に適用されるため、特別な設定不要
```

### 2. カスタムクラス

#### 通常の幾何学パターン
```tsx
<div className="bg-geometric-pattern">
  {/* コンテンツ */}
</div>
```

#### 強調された幾何学パターン
```tsx
<div className="bg-geometric-pattern-strong">
  {/* より目立つパターンが必要な場合 */}
</div>
```

#### ダーク版幾何学パターン
```tsx
<div className="bg-geometric-pattern-dark">
  {/* ダークモード用 */}
</div>
```

### 3. Tailwindユーティリティ

#### 新しいカラークラス
```tsx
// Navy系
<div className="bg-navy">
<p className="text-navy-700">
<button className="border-navy-300">

// Sky系
<div className="bg-sky">
<p className="text-sky-600">
<button className="border-sky-200">

// Base系
<div className="bg-base">
<div className="bg-base-dark">
```

## デザイン選択の理由

### なぜ幾何学パターンか？

1. **知的な印象**
   - 直線と円弧の組み合わせが、テクノロジーと人間性のバランスを表現
   - 規則的なパターンが信頼性を演出

2. **視覚的な奥行き**
   - 複数レイヤーの重なりが立体感を生む
   - 放射状グラデーションで空間的な広がり

3. **控えめな主張**
   - 透明度を極めて低く設定（2%〜8%）
   - コンテンツを邪魔せず、背景として機能

4. **パフォーマンス**
   - CSSとSVG data URIのみで実装
   - 追加の画像ファイル不要
   - モバイルでも軽量

### 水玉ではなく線にした理由

- **モダンな印象**: 線は現代的で洗練された印象
- **視線誘導**: グリッド線が自然に視線を誘導
- **柔軟性**: 線の太さ・間隔を調整しやすい

## モバイル最適化

### パフォーマンス考慮点

1. **軽量なSVG**
   - data URI形式で埋め込み
   - HTTPリクエスト削減

2. **シンプルなパターン**
   - 複雑すぎない幾何学形状
   - レンダリング負荷を最小化

3. **透明度の最適化**
   - 低透明度で描画コスト削減

## 実装ファイル

### 1. `app/globals.css`
- body要素に幾何学パターン自動適用
- カスタムユーティリティクラス定義
- スクロールバーのスタイリング

### 2. `tailwind.config.ts`
- 新カラーパレット（navy, sky, base）
- 既存カラーの維持（後方互換性）
- backgroundImageユーティリティ

### 3. `app/layout.tsx`
- メタデータとフォント設定
- グローバルスタイル読み込み

## 使用例

### セクション背景に適用
```tsx
<section className="py-20 bg-geometric-pattern">
  <div className="max-w-container mx-auto">
    {/* コンテンツ */}
  </div>
</section>
```

### 強調エリアに使用
```tsx
<div className="bg-geometric-pattern-strong rounded-2xl p-8">
  <h2 className="text-navy-700">重要なメッセージ</h2>
</div>
```

### カラーパレット活用
```tsx
<button className="bg-sky text-white hover:bg-sky-600">
  アクション
</button>

<p className="text-navy">
  メインテキスト
</p>
```

## カスタマイズ方法

### パターンの濃さを変更
`globals.css`の透明度を調整：
```css
/* 例: より濃いパターン */
linear-gradient(45deg, rgba(13, 27, 63, 0.05) 1px, transparent 1px)
/* 0.02 → 0.05 に変更 */
```

### グリッドサイズを変更
`background-size`を調整：
```css
background-size:
  80px 80px,  /* 60px → 80px */
  80px 80px;
```

### 新しいパターンを追加
SVG data URIを追加：
```css
url("data:image/svg+xml,%3Csvg...%3E")
```

## ブラウザ互換性

- ✅ Chrome/Edge (最新)
- ✅ Firefox (最新)
- ✅ Safari (最新)
- ✅ iOS Safari (iOS 12+)
- ✅ Chrome Android (最新)

全てのモダンブラウザで動作確認済み。
