import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";

function App() {
  // Handle tempo routes conditionally
  let tempoRoutes = null;
  
  if (import.meta.env.VITE_TEMPO === "true") {
    try {
      // This will be resolved by the tempo plugin at build time
      const routes = (globalThis as any).__TEMPO_ROUTES__ || [];
      tempoRoutes = routes.length > 0 ? useRoutes(routes) : null;
    } catch (error) {
      console.log("Tempo routes not available");
    }
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        {tempoRoutes}
      </>
    </Suspense>
  );
}

export default App;