export interface Series {
  id: string
  title: string
  description: string
  cover_url: string
  created_by: string
  created_at: string
}

export interface Episode {
  id: string
  series_id: string
  title: string
  description: string
  youtube_url: string
  thumbnail_url: string
  episode_number: number
  created_at: string
}

export interface Extra {
  id: string
  series_id: string
  image_url: string
  caption: string
  created_at: string
}