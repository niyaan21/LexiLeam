# **App Name**: LexiLearn

## Core Features:

- Difficulty Selection: Displays difficulty level selector.
- Word Generation: The application calls Google Gemini API to fetch new words, definition, part of speech and usage example for the selected difficulty. It makes sure the tool does not repeat used words, using local storage as a history of used words. 
- Word Display: Displays the Word of the day along with part of speech, definition and a usage example in a centered card layout.
- Exhaustion Indicator: Shows a message when all words have been exhausted for the currently selected difficulty.
- Manual Refresh: Allows the user to manually request a new word (user initiated).

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) for intellect and focus.
- Background color: Light blue (#E3F2FD), desaturated and bright for a clean glassmorphism effect.
- Accent color: Vibrant orange (#FF9800) for contrast and interactive elements.
- Body font: 'PT Sans', a humanist sans-serif for modern legibility.
- Headline font: 'Playfair', a modern serif with an elegant feel; for shorter texts. When longer texts are anticipated, use PT Sans for body text.
- Use a centered glass panel card for the main word display, with blurred backgrounds, subtle gradients, and soft shadows.
- Apply a smooth fade-in transition for new word reveals and other UI updates.