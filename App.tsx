import React, { useState } from 'react';
import SceneInputForm from './components/SceneInputForm';
import StoryboardGallery from './components/StoryboardGallery';
import ErrorNotification from './components/ErrorNotification';
import { generateStoryboardPanel } from './services/geminiService';
import type { StoryboardPanelData } from './types';

const ART_STYLES: Record<string, string> = {
  cinematic: 'Cinematic',
  anime: 'Anime',
  comic: 'Comic Book',
  fantasy: 'Fantasy Art',
  noir: 'Film Noir',
  '3d': '3D Render',
  pencil: 'Pencil Sketch',
  watercolor: 'Watercolor',
  pixel: 'Pixel Art',
};

function App() {
  const [panels, setPanels] = useState<StoryboardPanelData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('cinematic');

  const handleGeneratePanel = async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const styleName = ART_STYLES[selectedStyle];
      const imageUrl = await generateStoryboardPanel(prompt, styleName);
      
      const newPanel: StoryboardPanelData = {
        id: Date.now(),
        imageUrl: imageUrl,
        prompt: prompt,
        styleName: styleName,
      };

      setPanels((prevPanels) => [newPanel, ...prevPanels]);

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
            AI Storyboard Generator
          </h1>
          <p className="text-slate-400 mt-3 text-lg">
            Bring your scenes to life. Describe a scene, choose a style, and let AI create the visuals.
          </p>
        </header>

        <section className="mb-10">
          <SceneInputForm 
            onSubmit={handleGeneratePanel} 
            isLoading={isLoading}
            selectedStyle={selectedStyle}
            onStyleChange={setSelectedStyle}
            styles={ART_STYLES}
          />
        </section>

        <section>
          <StoryboardGallery panels={panels} isLoading={isLoading} />
        </section>
      </main>
      <ErrorNotification message={error} onClear={() => setError(null)} />
    </div>
  );
}

export default App;
