import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateChartImage() {
  try {
    console.log('Generating chart illustration with Gemini API...');
    
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `As an expert data visualization and infographic designer, create a professional, modern bar chart illustration that shows a comparison of 4 different learning methods for boxing with the following specifications:

DESIGN REQUIREMENTS:
- Professional, clean, modern design suitable for a business presentation
- Dark theme with subtle gradients (black/dark gray background)
- 4 vertical bars representing different learning methods
- Bar heights should reflect these scores: 2/10, 5/10, 6/10, 9/10 (one method significantly superior)
- Color scheme: Red (worst), Orange/Amber (poor), Blue (okay), Emerald/Green (excellent)
- Add a small crown icon or star above the highest performing bar
- Method names should be blurred/obscured or shown as "Method A", "Method B", etc.
- Include score numbers (2/10, 5/10, 6/10, 9/10) clearly visible
- Add subtle grid lines for professional appearance
- Title: "Boxing Learning Methods Effectiveness Comparison"
- Aspect ratio: 16:9 or suitable for presentation slide
- High contrast for readability
- Modern typography

STYLE:
- Corporate/professional presentation style
- Clean, minimalist design
- High quality illustration
- Suitable for business/educational context
- Dark theme to match existing presentation

The chart should clearly show that one method (9/10) dramatically outperforms the other three methods, creating visual impact and curiosity about which method is the winner.`;

    const result = await model.generateContent([prompt]);
    const response = await result.response;
    const text = response.text();
    
    console.log('Generated response from Gemini:');
    console.log(text);
    
    // Note: Gemini 1.5 Flash doesn't directly generate images, it generates text
    // For image generation, we'd need to use a different model or service
    // Let's create a data URL for the chart instead using the current CSS approach
    
    console.log('Gemini provided design guidance. Using CSS-based chart implementation.');
    
  } catch (error) {
    console.error('Error generating chart:', error);
  }
}

generateChartImage();