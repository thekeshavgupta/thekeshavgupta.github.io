import { useEffect } from 'react';
import './App.css';
import Container from './components/container';

function App() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', '#f7f7f5');
    }
  }, []);

  return (
    <div className="App">
      <Container />
    </div>
  );
}

export default App;
