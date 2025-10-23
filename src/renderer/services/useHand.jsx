import React, { useState } from 'react';

export default function useHand() {
  const [angle, setAngle] = useState(0);
  const [move, setMove] = useState(false);

  return { angle, setAngle, move, setMove };
}
