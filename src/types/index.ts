export type ImagePosition = 'top' | 'bottom'

export interface FixedImage {
  id: string
  // 外部URL、またはアップロードした画像のdata URL
  src: string
  alt: string
  position: ImagePosition
  // WordPressへアップロード済みの場合のURL（再アップロードを防ぐため）
  wpMediaUrl?: string
  wpMediaSite?: string
}

export interface WordPressSettings {
  siteUrl: string
  username: string
  appPassword: string
}

export type Honorific = 'さん' | 'くん' | 'ちゃん'

// 生徒の頑張り紹介ブログ用の設定（毎回同じ自己紹介などのテンプレ）
export interface PraiseSettings {
  // 記事の冒頭に入れる文章（自己紹介など）
  introTemplate: string
  // 記事の末尾に入れる文章
  closingTemplate: string
  defaultHonorific: Honorific
  // 設定タブの固定画像をこの記事にも入れるか
  useFixedImages: boolean
}

export interface Settings {
  blogIndexUrl: string
  referenceLinks: string[]
  ngWords: string[]
  closingText: string
  fixedImages: FixedImage[]
  wordpress: WordPressSettings
  praise: PraiseSettings
}

export interface PraiseGenerateRequest {
  grade: string
  initial: string
  honorific: Honorific
  achievement: string
  ngWords: string[]
  introTemplate: string
  closingTemplate: string
}

export interface GenerateRequest {
  blogIndexUrl: string
  referenceLinks: string[]
  ngWords: string[]
  closingText: string
  customInstruction?: string
}

export interface GenerateResponse {
  success: boolean
  article?: string
  error?: string
}

export interface ScrapedContent {
  url: string
  title: string
  content: string
}

export interface WordPressImagePayload {
  id: string
  src: string
  alt: string
  position: ImagePosition
}

export interface WordPressDraftRequest {
  wordpress: WordPressSettings
  title: string
  // 本文のHTML（固定画像を除く）
  content: string
  images: WordPressImagePayload[]
}

export interface WordPressDraftResponse {
  success: boolean
  postId?: number
  editUrl?: string
  previewUrl?: string
  // アップロードした画像のid → WordPress上のURL
  uploadedImages?: Record<string, string>
  error?: string
}
