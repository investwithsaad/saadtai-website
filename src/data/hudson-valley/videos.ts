/**
 * Video library. Add only Saad's own videos, with the public YouTube URL or
 * Instagram permalink. YouTube entries render an embed plus VideoObject
 * structured data; Instagram entries render a link (Instagram embeds need
 * their script and are slow, so they are linked instead).
 */
export type VideoCategory =
  | 'Property tours'
  | 'Town tours'
  | 'Relocation advice'
  | 'Market updates'
  | 'Buyer education'
  | 'Local lifestyle'

export interface HvVideo {
  title: string
  category: VideoCategory
  platform: 'youtube' | 'instagram'
  /** YouTube video id, or the Instagram permalink */
  idOrUrl: string
  description: string
  uploadDate: string // YYYY-MM-DD
  townSlug?: string
}

export const videoCategories: VideoCategory[] = [
  'Property tours',
  'Town tours',
  'Relocation advice',
  'Market updates',
  'Buyer education',
  'Local lifestyle',
]

export const hvVideos: HvVideo[] = []
