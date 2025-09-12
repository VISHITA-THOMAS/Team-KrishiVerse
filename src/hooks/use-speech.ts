'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';

interface SpeechOptions {
  text: string;
  lang?: string;
  voice?: SpeechSynthesisVoice;
}

export function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
      const loadVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;

      return () => {
        window.speechSynthesis.onvoiceschanged = null;
      };
    }
  }, []);

  const speak = useCallback(({ text, lang = 'en-US' }: SpeechOptions) => {
    if (!isSupported) {
      toast({
        title: 'Speech not supported',
        description: 'Your browser does not support text-to-speech.',
        variant: 'destructive',
      });
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to find Malayalam voice, fallback to specified lang or default
    const mlVoice = voices.find(voice => voice.lang.startsWith('ml'));
    const targetLang = lang.startsWith('ml') ? 'ml-IN' : lang;

    utterance.lang = mlVoice ? mlVoice.lang : targetLang;
    const selectedVoice = voices.find(voice => voice.lang === utterance.lang);
    if(selectedVoice) {
        utterance.voice = selectedVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (event) => {
      console.error('SpeechSynthesis Error', event);
      setIsSpeaking(false);
       toast({
        title: 'Speech Error',
        description: 'Could not play the audio.',
        variant: 'destructive',
      });
    };

    window.speechSynthesis.speak(utterance);
  }, [isSupported, isSpeaking, voices, toast]);

  return { isSupported, isSpeaking, speak };
}
