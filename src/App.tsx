import Router from './Router'
import  { Suspense } from 'react';

function App() {
  return (
    <Suspense fallback="">
      <Router/>
    </Suspense>
  )
}

export default App
