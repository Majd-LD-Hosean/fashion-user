"use client";

import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  aspectRatio?: "16:9" | "4:3" | "1:1";
  autoplay?: boolean;
  loop?: boolean;
}

export default function VideoPlayer({
  videoUrl,
  thumbnailUrl,
  aspectRatio = "16:9",
  autoplay = false,
  loop = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showThumbnail, setShowThumbnail] = useState(
    !!thumbnailUrl && !autoplay
  );
  const [isHovering, setIsHovering] = useState(false);

  const aspectRatioClass = {
    "16:9": "aspect-video",
    "4:3": "aspect-4/3",
    "1:1": "aspect-square",
  }[aspectRatio];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      const progress = (video.currentTime / video.duration) * 100;
      setProgress(progress);
    };

    video.addEventListener("timeupdate", updateProgress);
    return () => video.removeEventListener("timeupdate", updateProgress);
  }, []);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const handleFocus = () => setIsHovering(true);
    const handleBlur = () => setIsHovering(false);

    controls.addEventListener("focus", handleFocus, true);
    controls.addEventListener("blur", handleBlur, true);

    return () => {
      controls.removeEventListener("focus", handleFocus, true);
      controls.removeEventListener("blur", handleBlur, true);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (autoplay) {
      video.play().catch((error) => {
        console.error("Autoplay was prevented:", error);
        setIsPlaying(false);
      });
    }
  }, [autoplay]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleProgressChange = (newValue: number[]) => {
    const video = videoRef.current;
    if (video) {
      const newTime = (newValue[0] / 100) * video.duration;
      video.currentTime = newTime;
      setProgress(newValue[0]);
    }
  };

  const handleVolumeChange = (newValue: number[]) => {
    const newVolume = newValue[0];
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
      if (isMuted) {
        setVolume(videoRef.current.volume);
      } else {
        setVolume(0);
      }
    }
  };

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
      setShowThumbnail(false);
    }
  };

  return (
    <div
      className={`max-w-2xl mx-auto my-8 relative ${aspectRatioClass}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="relative w-full h-full">
        {showThumbnail && thumbnailUrl && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src={thumbnailUrl}
              alt="Video thumbnail"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute"
              onClick={handlePlayClick}
            >
              <Play className="h-16 w-16 text-white" />
            </Button>
          </div>
        )}
        <video
          ref={videoRef}
          className="w-full h-full rounded-lg shadow-lg object-cover"
          src={videoUrl}
          poster={thumbnailUrl || undefined}
          autoPlay={autoplay}
          loop={loop}
          playsInline
          onPlay={() => {
            setShowThumbnail(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
        />
        <div
          ref={controlsRef}
          className={`absolute bottom-0 rounded-b-lg left-0 right-0 bg-black bg-opacity-50 text-white p-4 transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <Button variant="ghost" size="icon" onClick={togglePlay}>
              {isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6" />
              )}
            </Button>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" onClick={toggleMute}>
                {isMuted ? (
                  <VolumeX className="h-6 w-6" />
                ) : (
                  <Volume2 className="h-6 w-6" />
                )}
              </Button>
              <Slider
                className="w-24"
                value={[volume]}
                max={1}
                step={0.01}
                onValueChange={handleVolumeChange}
              />
            </div>
          </div>
          <Slider
            className="w-full"
            value={[progress]}
            max={100}
            step={0.1}
            onValueChange={handleProgressChange}
          />
        </div>
      </div>
    </div>
  );
}
