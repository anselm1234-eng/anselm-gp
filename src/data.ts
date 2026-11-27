import type { Setter } from './store'

// We define the type so the rest of the game doesn't break
export interface SavedScore {
  id: string
  name: string
  thumbnail: string
  time: number
}

// 1. Mock Leaderboard: Returns an empty list instead of fetching from a database
export const getScores = (limit = 50): PromiseLike<SavedScore[]> => {
  return Promise.resolve([]) 
}

// 2. Mock Score Saving: Just logs to the console instead of saving to a database
export const insertScore = ({ name, thumbnail, time }: Omit<SavedScore, 'id'>): PromiseLike<SavedScore[]> => {
  console.log('Score would have been saved:', { name, thumbnail, time })
  return Promise.resolve([]) 
}

// 3. Mock Authentication: Does nothing, but stops other files from crashing
export const setupSession = (set: Setter) => {
  set({ session: null })
}

export const authenticateUser = (provider: any) => {
  console.log('Authentication is disabled')
}

export const unAuthenticateUser = () => {
  console.log('Authentication is disabled')
}