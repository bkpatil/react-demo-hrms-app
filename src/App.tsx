import './App.css';
import Layout from './layouts/MainLayout/MainLayout';

function App() {
  return (
    <Layout>
      <div>
        <h1>Welcome to My Application</h1>
        <p>This is the main content area. You can put any content here.</p>
        
        <div style={{ marginTop: '2rem' }}>
          <h2>Features</h2>
          <ul>
            <li>Clean and simple layout</li>
            <li>Responsive design</li>
            <li>No external dependencies</li>
            <li>Easy to customize</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}

export default App;