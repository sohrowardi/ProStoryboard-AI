export interface StoryboardPanelData {
  id: number;
  imageUrl: string;
  prompt: string; // The prompt for the image generator
  styleName: string;
  shotNumber: number;
  shotType: string;
  action: string; // The action description for the panel
  dialogue: string; // The dialogue for the panel
}
