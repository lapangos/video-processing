import React from 'react';
import VideoProcessor from './components/VideoProcessor';
import './styles/App.css';

const App: React.FC = () => {
    return (
        <div className="App">
            <h1>WhatsApp Video Processing</h1>
            <VideoProcessor />
        </div>
    );
};

export default App;