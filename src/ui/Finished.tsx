import { useEffect, useState } from 'react'
import { useStore } from '../store'
import { getScores } from '../data'
import { readableTime, Scores } from './LeaderBoard'
import type { SavedScore } from '../data'

export const Finished = (): JSX.Element => {
  const [reset, time] = useStore(({ actions: { reset }, finished }) => [reset, finished])
  const [scores, setScores] = useState<SavedScore[]>([])

  const updateScores = () => {
    getScores().then(setScores)
  }

  useEffect(updateScores, [time])

  return (
    <div className="finished-screen">
      <div className="finished-content">
        
        <h2 className="race-complete">Race Complete</h2>
        
        <div className="time-container">
          <span className="time-label">YOUR TIME</span>
          <span className="time-display">{readableTime(time)}</span>
        </div>

        <div className="leaderboard-wrapper">
          <Scores className="leaderboard" scores={scores} />
        </div>

        <button className="restart-btn" onClick={reset}>
          Restart Race
        </button>

      </div>
    </div>
  )
}