import { useEffect, useRef } from 'react';

interface RemoteAudioProps {
    stream: MediaStream;
}

export function RemoteAudio({ stream }: RemoteAudioProps) {
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.srcObject = stream;
        }
    }, [stream]);

    return <audio ref={audioRef} autoPlay playsInline />;
}