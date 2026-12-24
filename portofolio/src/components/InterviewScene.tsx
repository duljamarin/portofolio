import React from 'react';

type SceneProps = { label: string; left: string; right: string; glass: string; glassLine: string };

/** Two chairs across an interview table, from the cover of Explain It Out Loud. */
export const InterviewScene: React.FC<SceneProps> = ({ label, left, right, glass, glassLine }) => (
  <svg className="scene" viewBox="0 0 480 270" role="img" aria-label={label}>
    <g fill={left}>
      <path d="M12 2l12-2 13 134h-14z" />
      <path d="M22 131q42-6 98 0v12H22z" />
      <path d="M25 142h13L22 270H8z" />
      <path d="M104 142h13l13 128h-13z" />
      <path d="M20 200h100v5H20z" />
    </g>
    <g fill={right}>
      <path d="M136 94h232v17H136z" />
      <path d="M152 110h11v160h-11z" />
      <path d="M342 110h11v160h-11z" />
      <path d="M186 88h52v6h-52z" />
      <path d="M468 2l-12-2-13 134h14z" />
      <path d="M458 131q-42-6-78 0v12h78z" />
      <path d="M455 142h-13l16 128h14z" />
      <path d="M396 142h-13l-11 128h13z" />
      <path d="M380 200h80v5h-80z" />
    </g>
    <path d="M289 60h25l-4 34h-17z" fill={glass} stroke={glassLine} strokeWidth={3} />
  </svg>
);
