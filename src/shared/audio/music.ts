import { useSyncExternalStore } from "react";
import music1 from "@/shared/assets/audio/music1.mp3";
import music2 from "@/shared/assets/audio/music2.mp3";
import music3 from "@/shared/assets/audio/music3.mp3";
import music4 from "@/shared/assets/audio/music4.mp3";
import music5 from "@/shared/assets/audio/music5.mp3";

const TRACKS = [music1, music2, music3, music4, music5];
const STORAGE_KEY = "coo-muted";
const VOLUME_STORAGE_KEY = "coo-volume";
const VOLUME = 0.10;
const VOLUME_DUCKED = 0.08;

function shuffleTracks<T>(tracks: T[]): T[] {
    const shuffled = [...tracks];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function loadVolume(): number {
    try {
        const saved = localStorage.getItem(VOLUME_STORAGE_KEY);

        if (saved !== null) {
            const value = Number(saved);

            if (Number.isFinite(value)) {
                return Math.max(0, Math.min(1, value));
            }
        }

        return localStorage.getItem(STORAGE_KEY) === "true" ? 0 : VOLUME;
    } catch {
        return VOLUME;
    }
}

const tracks = shuffleTracks(TRACKS);
const listeners = new Set<() => void>();

let volume = loadVolume();
let previousVolume = volume > 0 ? volume : VOLUME;
let muted = volume === 0;
let ducked = false;
let index = 0;
let started = false;

const audio = new Audio(tracks[0]);
audio.volume = volume;

function updateAudioVolume() {
    audio.volume = ducked ? Math.min(volume, VOLUME_DUCKED) : volume;
}

function playTrack(i: number) {
    index = i % tracks.length;
    audio.src = tracks[index];
    audio.play().catch(() => { });
}

audio.addEventListener("ended", () => playTrack(index + 1));
audio.addEventListener("error", () => playTrack(index + 1));

export function startMusic() {
    if (started) return;

    started = true;
    audio.play().catch(() => {
        started = false;
    });
}

export function setVolume(next: number) {
    volume = Math.max(0, Math.min(1, next));

    if (volume > 0) {
        previousVolume = volume;
    }

    muted = volume === 0;
    updateAudioVolume();

    try {
        localStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
        localStorage.setItem(STORAGE_KEY, String(muted));
    } catch {
        //
    }

    listeners.forEach((l) => l());
}

export function setMuted(next: boolean) {
    setVolume(next ? 0 : previousVolume || VOLUME);
}

export function duckMusic(on: boolean) {
    ducked = on;
    updateAudioVolume();
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useMusic() {
    const isMuted = useSyncExternalStore(subscribe, () => muted);
    const currentVolume = useSyncExternalStore(subscribe, () => volume);

    return {
        muted: isMuted,
        volume: currentVolume,
        setVolume,
        toggleMute: () => setMuted(!muted),
    };
}