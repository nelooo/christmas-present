# Christmas Present - Intensive English Training

This application is a Christmas present surprise disguised as an Intensive English Training program.

## Description

The user (the child) is presented with a "Grammar Proficiency Assessment". They must complete 5 modules (challenges) to unlock the final surprise.

The challenges cover:
1. Grammar (Present Simple vs Present Continuous)
2. Vocabulary (Synonyms)
3. Prepositions
4. Verb Forms (Past Simple)
5. Unscrambling Sentences

Upon completion, a PDF is revealed containing the Christmas present message.

## Setup

1. **Install Dependencies**
   This project uses Python to generate the PDF.
   ```bash
   pip install -r requirements.txt
   ```

2. **Generate the PDF**
   Run the generation script to create the placeholder PDF.
   ```bash
   python3 generate_pdf.py
   ```
   *Note: You can replace `assets/surprise.pdf` with your own PDF file.*

3. **Run the Application**
   You can serve the application using a simple HTTP server.
   ```bash
   python3 -m http.server
   ```
   Then open `http://localhost:8000` in your browser.

## Customization

- Edit `script.js` to change the questions.
- Edit `generate_pdf.py` to change the default PDF content.
- Replace `assets/surprise.pdf` with the real present (e.g., a gift card code, a certificate, or a clue).
