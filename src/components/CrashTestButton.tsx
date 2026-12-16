import { useState } from 'react';

export function CrashTestButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test crash triggered by user');
  }

  return (
    <button type="button" onClick={() => setShouldCrash(true)}>
      Test Error Boundary
    </button>
  );
}
