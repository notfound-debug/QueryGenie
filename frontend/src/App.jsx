import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [question, setQuestion] = useState('');
  const [sql, setSql] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSchema, setShowSchema] = useState(false); // Toggle for Schema info

  // Hardcoded schema info (In a real app, fetch this from backend!)
  const schemaInfo = [
    { name: "id", type: "INTEGER" },
    { name: "product_name", type: "TEXT" },
    { name: "category", type: "TEXT (Electronics, Furniture...)" },
    { name: "amount", type: "REAL" },
    { name: "sale_date", type: "DATE (YYYY-MM-DD)" },
    { name: "region", type: "TEXT (North, South, East, West)" }
  ];

  const suggestions = [
    "Show me all electronics",
    "Total sales in the West region",
    "List top 3 most expensive products",
    "Count items sold in Furniture"
  ];

  const handleAsk = async (queryText = question) => {
    if (!queryText) return;
    
    // Update input box if user clicked a suggestion
    setQuestion(queryText);
    
    setLoading(true);
    setError('');
    setSql('');
    setData([]);

    try {
      const response = await axios.post('http://localhost:5000/ask', {
        question: queryText
      });

      setSql(response.data.sql);
      setData(response.data.result);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch data. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🧞‍♂️ QueryGenie</h1>
        <p>Natural Language to SQL Generator</p>
      </header>

      {/* SUGGESTION CHIPS */}
      <div className="suggestions">
        <span className="suggestion-label">Try asking:</span>
        {suggestions.map((s, i) => (
          <button key={i} className="chip" onClick={() => handleAsk(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="search-box">
        <input 
          type="text" 
          placeholder="Ask a question..." 
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
        />
        <button onClick={() => handleAsk()} disabled={loading}>
          {loading ? 'Thinking...' : 'ASK GENIE'}
        </button>
      </div>

      {/* SCHEMA TOGGLE */}
      <div className="schema-section">
        <button 
          className="schema-toggle" 
          onClick={() => setShowSchema(!showSchema)}
        >
          {showSchema ? 'Hide Database Schema ▲' : 'Show Database Schema ▼'}
        </button>
        
        {showSchema && (
          <div className="schema-box">
            <h4>Table: transactions</h4>
            <ul>
              {schemaInfo.map((col, idx) => (
                <li key={idx}>
                  <span className="col-name">{col.name}</span>
                  <span className="col-type">{col.type}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {error && <div className="error">{error}</div>}

      {/* SQL & RESULTS */}
      {sql && (
        <div className="sql-box">
          <h3>Generated SQL:</h3>
          <code>{sql}</code>
        </div>
      )}

      {data.length > 0 && (
        <div className="results-table">
          <table>
            <thead>
              <tr>
                {Object.keys(data[0]).map((key) => (
                  <th key={key}>{key.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr key={index}>
                  {Object.values(row).map((val, i) => (
                    <td key={i}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {data.length === 0 && sql && !loading && !error && (
        <p className="no-data">No results found for this query.</p>
      )}
    </div>
  );
}

export default App;