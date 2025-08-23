import { GoogleGenerativeAI } from '@google/generative-ai';
import fetch from 'node-fetch';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

// Expert-crafted prompt for image generation
const imagePrompt = `Professional data visualization: Boxing learning methods effectiveness comparison chart

STYLE: Modern corporate presentation, dark theme, high-contrast, professional infographic

LAYOUT: 
- 4 vertical bars in ascending order: 2/10, 5/10, 6/10, 9/10
- Dark gradient background (deep charcoal to black)
- Subtle grid lines for professional appearance
- Clean, modern typography (sans-serif)

BARS:
- Bar 1 (2/10): Dark red (#B22222), very short, labeled "Method A"
- Bar 2 (5/10): Amber/Orange (#FF8C00), medium-short, labeled "Method B" 
- Bar 3 (6/10): Deep blue (#1976D2), medium height, labeled "Method C"
- Bar 4 (9/10): Emerald green (#508549), significantly taller, labeled "Method D" with gold crown icon above

DETAILS:
- Title: "Boxing Learning Methods Effectiveness Comparison"
- Method names blurred or partially obscured for mystery
- Clear score numbers (2/10, 5/10, 6/10, 9/10) below each bar
- Subtle drop shadows on bars
- Professional spacing and alignment
- 16:9 aspect ratio suitable for presentation
- High contrast white/light text on dark background
- Gold crown or star icon above the highest bar
- Teaser text: "Which method is the winner?"

QUALITY: Photorealistic, high resolution, corporate presentation quality, suitable for business/educational context`;

async function generateImage() {
  console.log('Attempting to generate image with various methods...');
  
  try {
    // Method 1: Try to use text-to-image if available
    console.log('Method 1: Checking Gemini capabilities...');
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `Create a detailed SVG code for a professional bar chart with the following specifications:
    ${imagePrompt}
    
    Please provide complete, valid SVG markup that I can save as a .svg file.`;
    
    const result = await model.generateContent([prompt]);
    const response = await result.response;
    const svgCode = response.text();
    
    // Extract SVG if present
    const svgMatch = svgCode.match(/<svg[\s\S]*?<\/svg>/);
    if (svgMatch) {
      const svgContent = svgMatch[0];
      fs.writeFileSync('./src/chart.svg', svgContent);
      console.log('✅ SVG chart generated and saved as chart.svg');
      return true;
    }
    
    console.log('Gemini response (no SVG found):');
    console.log(svgCode);
    
  } catch (error) {
    console.error('Error generating image:', error.message);
  }
  
  // Method 2: Create a high-quality data URL image
  console.log('Method 2: Creating fallback chart implementation...');
  
  const fallbackMessage = `
  Since direct image generation isn't available, here are your options:
  
  1. Use the expert prompt above with:
     - DALL-E 3 (OpenAI)
     - Midjourney
     - Stable Diffusion
     - Adobe Firefly
  
  2. The current CSS implementation already follows Gemini's design recommendations
  
  3. I can create an even more advanced CSS/SVG hybrid chart
  `;
  
  console.log(fallbackMessage);
  return false;
}

generateImage();