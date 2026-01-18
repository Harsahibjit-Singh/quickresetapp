import { NextResponse } from 'next/server';

const CONTENT_STRATEGIES = {
  panic: {
    title: "Deep Grounding",
    technique: "5-4-3-2-1 Technique",
    steps: [
      "Look around. Name 5 things you can see.",
      "Name 4 things you can physically feel.",
      "Name 3 sounds you can hear.",
      "Name 2 things you can smell.",
      "Name 1 thing you can taste."
    ],
    audioUrl: "https://example.com/audio/panic-reset.mp3", // Replace with real URL
    color: "#FF4D4D" // Red
  },
  anxious: {
    title: "Box Breathing",
    technique: "4-4-4-4 Breathing",
    steps: [
      "Inhale for 4 seconds.",
      "Hold for 4 seconds.",
      "Exhale for 4 seconds.",
      "Hold for 4 seconds."
    ],
    audioUrl: "https://example.com/audio/box-breathing.mp3",
    color: "#FFA500" // Orange
  },
  overthinking: {
    title: "Brain Dump",
    technique: "Journaling",
    steps: [
      "Write down the one thought looping in your head.",
      "Ask: Is this true right now?",
      "Ask: Can I control this right now?"
    ],
    color: "#4D79FF" // Blue
  },
  // Default fallback
  default: {
    title: "Just Breathe",
    technique: "Simple Exhale",
    steps: ["Take a deep breath in...", "Let it out slowly."],
    color: "#888888"
  }
};

export async function GET(req, { params }) {
  const { emotion } = params;
  
  // Get content for requested emotion, or fallback to default
  const content = CONTENT_STRATEGIES[emotion] || CONTENT_STRATEGIES['default'];

  return NextResponse.json(content);
}