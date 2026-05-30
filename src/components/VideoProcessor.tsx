import React, { useState } from 'react';

const VideoProcessor: React.FC = () => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [videoURL, setVideoURL] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setVideoFile(file);
            setVideoURL(URL.createObjectURL(file));
        }
    };

    const handleProcessVideo = () => {
        // Add video processing logic here
        console.log('Processing video:', videoFile);
    };

    return (
        <div>
            <h1>WhatsApp Video Processor</h1>
            <input type="file" accept="video/*" onChange={handleFileChange} />
            {videoURL && (
                <div>
                    <video width="400" controls>
                        <source src={videoURL} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <button onClick={handleProcessVideo}>Process Video</button>
                </div>
            )}
        </div>
    );
};

export default VideoProcessor;