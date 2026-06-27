import React from 'react'
import { useSelector } from 'react-redux'

const Counter2 = () => {
  const counter = useSelector(state => state.counter)

  return (
    <div className="counter2-card">
      <h2 className="counter2-title">Counter2 (Sync State):</h2>
      <p className="counter2-val">{counter}</p>
    </div>
  )
}

export default Counter2