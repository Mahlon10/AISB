'use client'

import { useState, useRef } from 'react'
import styles from './AnimatedSendButton.module.css'

interface AnimatedSendButtonProps {
  text: string
}

export default function AnimatedSendButton({
  text,
}: AnimatedSendButtonProps) {
  const [sent, setSent] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  function handleClick() {
    if (sent) return
    setSent(true)
  }

  return (
    <button
      ref={btnRef}
      type="button"
      className={`${styles.button} ${sent ? styles.sent : ''}`}
      onClick={handleClick}
    >
      <div className={styles.outline} />

      {/* Default state */}
      <div className={`${styles.state} ${styles.defaultState}`}>
        <span className={styles.icon}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </span>
        <p>
          Explore
        </p>
      </div>

      {/* Sent state */}
      <div className={`${styles.state} ${styles.sentState}`}>
        <span className={styles.icon}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      </div>
    </button>
  )
}

