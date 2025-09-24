import React, { useState, useRef } from 'react';
import './AudioExercisePage.css';

// Variable global para almacenar la grabación
let globalAudioBuffer = null;
let globalAudioTest = null;

const AudioExercisePage = () => {
    const [recording, setRecording] = useState(false);
    const [hasRecording, setHasRecording] = useState(false);
    const [error, setError] = useState('');
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    const handleRecordAudio = async () => {
        if (!recording) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorderRef.current = new MediaRecorder(stream);

                mediaRecorderRef.current.ondataavailable = (event) => {
                    audioChunksRef.current.push(event.data);
                };

                mediaRecorderRef.current.onstop = async () => {
                    const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
                    const buffer = await blob.arrayBuffer();

                    // Almacenar en variable global
                    globalAudioBuffer = buffer;
                    setHasRecording(true);

                    audioChunksRef.current = [];
                    stream.getTracks().forEach(track => track.stop());
                };

                mediaRecorderRef.current.start();
                setRecording(true);
            } catch (err) {
                console.error("Error de acceso al micrófono:", err);
                setError('Se requiere acceso al micrófono para grabar');
            }
        } else {
            mediaRecorderRef.current.stop();
            setRecording(false);
        }
    };

    const handleDownload = () => {
        if (!globalAudioBuffer) return;

        // Crear Blob solo para descarga
        const downloadBlob = new Blob([globalAudioBuffer], { type: 'audio/wav' });
        globalAudioTest = new Blob([globalAudioBuffer], { type: 'audio/wav' });
        const downloadUrl = URL.createObjectURL(downloadBlob);

        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `grabacion-${Date.now()}.wav`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
    };

    const handleSubmit = async () => {

        try {

            if (!globalAudioBuffer) return;

            // Crear Blob solo para descarga
            const downloadBlob = new Blob([globalAudioBuffer], { type: 'audio/wav' });
            globalAudioTest = new Blob([globalAudioBuffer], { type: 'audio/wav' });
            const downloadUrl = URL.createObjectURL(downloadBlob);

            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `grabacion-${Date.now()}.wav`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(downloadUrl);

            const fileTargetPath = '/apple-voz.wav';
            const fileTestPath = '/apple-voz.wav';

            const fileTargetResponse = await fetch(fileTargetPath);
            const fileTestResponse = downloadBlob;

            console.log('Aquí se imprime el fileTargetResponse', fileTargetResponse);
            console.log('Aquí se imprime el fileTestResponse', fileTestResponse);

            if (!fileTargetResponse.ok || !fileTestResponse) {
                throw new Error('Error al cargar los archivos');
            }

            const fileTargetBuffer = await fileTargetResponse.arrayBuffer();
            const fileTestBuffer = await fileTestResponse.arrayBuffer();

            const wavFile = new File([fileTestBuffer], 'grabacion-usuario.wav', {
                type: 'audio/wav',
            });

            const wavFile2 = new File([fileTargetBuffer], 'pre-grabacion.wav', {
                type: 'audio/wav',
            });

            console.log('Este es el wavFile', wavFile);

            const formData = new FormData();

            // Añadir archivos con verificación
            if (!(wavFile2 instanceof File)) {
                throw new Error('file_target no es un File válido');
            }
            formData.append('file_target', wavFile2);

            if (!(wavFile instanceof File)) {
                throw new Error('file_test no es un File válido');
            }
            formData.append('file_test', wavFile);

            formData.forEach((value, key) => {
                console.log(`${key}: ${value}`);
            });

            const response = await fetch('http://127.0.0.1:8000/wordpractice/v1/review/answer', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            console.log('Respuesta del backend:', data);
        } catch (error) {
            console.error('Error:', error.message);
        }
    };

    return (
        <div className="container">
            <h2>Ejercicio de Pronunciación</h2>

            <div className="recording-section">
                <button
                    onClick={handleRecordAudio}
                    className={`record-button ${recording ? 'recording' : ''}`}
                >
                    {recording ? 'Detener grabación' : 'Iniciar grabación'}
                </button>

                {error && <p className="error-message">{error}</p>}

                {hasRecording && (
                    <div className="audio-section">
                        <h3>Previsualización:</h3>
                        <audio
                            controls
                            src={URL.createObjectURL(new Blob([globalAudioBuffer], { type: 'audio/wav' }))}
                        />
                        <button
                            onClick={handleDownload}
                            className="download-button"
                        >
                            Descargar grabación
                        </button>
                    </div>
                )}
            </div>

            <div className="upload-section">
                <h2>Verificación de pronunciación</h2>
                <button onClick={handleSubmit} className="submit-button">
                    Enviar para evaluación
                </button>
            </div>
        </div>
    );
};

export default AudioExercisePage; 