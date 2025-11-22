import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  try {
    const { prompt, nailColor, outfitColor, background } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    // Convert hex color to descriptive name
    const colorName = hexToColorName(nailColor);
    const outfitColorName = hexToColorName(outfitColor);

    // Build the comprehensive DALL-E prompt
    const dallePrompt = `Ultra-realistic, high-fashion product photography for luxury nail polish brand Aloha Nails.

SCENE: ${prompt}

HANDS & NAILS (CRITICAL):
- Perfect, flawless female hands with elegant fingers
- Professional manicure with EXACTLY ${colorName} nail polish (#${nailColor.replace('#', '')})
- Nails are perfectly shaped, glossy, and ultra-realistic
- Natural skin texture with perfect lighting
- Hands positioned gracefully and elegantly

OUTFIT:
- Model wearing ${outfitColorName} outfit that PERFECTLY MATCHES the nail polish color
- High-fashion, luxury styling
- Professional wardrobe styling

BACKGROUND:
- ${background} background
- Luxury, high-end aesthetic
- Professional studio lighting with soft shadows
- Editorial magazine quality

SAFETY TEXT (MANDATORY):
- Include a colored circle badge in the composition
- Inside the circle, the text reads EXACTLY: "TPO FREE • HEMA FREE"
- Text must be perfectly spelled, clear, and legible
- Circle color complements the overall color scheme
- Professional graphic design quality

OVERALL STYLE:
- Ultra-realistic, photorealistic quality
- Professional commercial photography
- High-fashion editorial style
- Perfect lighting and composition
- Suitable for social media and advertising
- Magazine cover quality
- 8K resolution details

Focus on: Perfect hands, flawless nails, color coordination, luxury aesthetic, and the mandatory safety text badge.`;

    // Generate 2 variations
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: dallePrompt,
      n: 1,
      size: '1024x1024',
      quality: 'hd',
      style: 'natural',
    });

    // Generate a second variation with slightly different styling
    const dallePrompt2 = `${dallePrompt}

Alternative angle and pose with the same specifications.`;

    const response2 = await openai.images.generate({
      model: 'dall-e-3',
      prompt: dallePrompt2,
      n: 1,
      size: '1024x1024',
      quality: 'hd',
      style: 'natural',
    });

    const images = [
      response.data?.[0]?.url,
      response2.data?.[0]?.url,
    ].filter(Boolean) as string[];

    return NextResponse.json({ images });
  } catch (error: any) {
    console.error('Error generating images:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate images' },
      { status: 500 }
    );
  }
}

function hexToColorName(hex: string): string {
  const colors: { [key: string]: string } = {
    '#FF69B4': 'hot pink',
    '#FFB6C1': 'light pink',
    '#FF1493': 'deep pink',
    '#FF0000': 'red',
    '#DC143C': 'crimson',
    '#8B0000': 'dark red',
    '#FFA500': 'orange',
    '#FF8C00': 'dark orange',
    '#FFD700': 'gold',
    '#FFFF00': 'yellow',
    '#00FF00': 'lime green',
    '#008000': 'green',
    '#00FFFF': 'cyan',
    '#0000FF': 'blue',
    '#000080': 'navy blue',
    '#4B0082': 'indigo',
    '#800080': 'purple',
    '#8B008B': 'dark magenta',
    '#EE82EE': 'violet',
    '#FFC0CB': 'pink',
    '#FFFFFF': 'white',
    '#000000': 'black',
    '#808080': 'gray',
    '#C0C0C0': 'silver',
    '#A52A2A': 'brown',
    '#DEB887': 'burlywood',
    '#F0E68C': 'khaki',
    '#E6E6FA': 'lavender',
    '#FFE4E1': 'misty rose',
    '#FF6347': 'tomato red',
    '#FF4500': 'orange red',
    '#DA70D6': 'orchid',
    '#BA55D3': 'medium orchid',
    '#9370DB': 'medium purple',
    '#4169E1': 'royal blue',
    '#1E90FF': 'dodger blue',
    '#00BFFF': 'deep sky blue',
    '#87CEEB': 'sky blue',
    '#B0E0E6': 'powder blue',
    '#ADD8E6': 'light blue',
    '#48D1CC': 'medium turquoise',
    '#40E0D0': 'turquoise',
    '#00CED1': 'dark turquoise',
    '#20B2AA': 'light sea green',
    '#3CB371': 'medium sea green',
    '#2E8B57': 'sea green',
    '#228B22': 'forest green',
    '#32CD32': 'lime green',
    '#7FFF00': 'chartreuse',
    '#ADFF2F': 'green yellow',
    '#9ACD32': 'yellow green',
    '#F08080': 'light coral',
    '#FA8072': 'salmon',
    '#E9967A': 'dark salmon',
    '#FFA07A': 'light salmon',
    '#FF7F50': 'coral',
  };

  // Return exact match or approximate based on RGB
  if (colors[hex.toUpperCase()]) {
    return colors[hex.toUpperCase()];
  }

  // Parse hex to RGB
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  // Simple color approximation
  if (r > 200 && g < 100 && b < 100) return 'red';
  if (r > 200 && g > 100 && b < 100) return 'orange';
  if (r > 200 && g > 200 && b < 100) return 'yellow';
  if (r < 100 && g > 200 && b < 100) return 'green';
  if (r < 100 && g < 100 && b > 200) return 'blue';
  if (r > 150 && g < 100 && b > 150) return 'purple';
  if (r > 200 && g < 150 && b > 150) return 'pink';
  if (r > 200 && g > 200 && b > 200) return 'white';
  if (r < 50 && g < 50 && b < 50) return 'black';

  return `custom color (${hex})`;
}
