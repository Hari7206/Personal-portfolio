"use client";
import useLenis from '../hooks/useLenis'

function SmoothScroller({ children }) {

    useLenis();
  return (
   <>{children}</>
  )
}

export default SmoothScroller