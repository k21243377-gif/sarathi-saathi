# Sarathi Saathi 🚗

### Understand. Prepare. Drive.

Sarathi Saathi is a simple citizen-assistance website that helps people understand the driving licence application process before they apply through the official Parivahan website.

## 💡 Why Sarathi Saathi?

For first-time applicants, the driving licence process can be confusing.

People may not know:

- Which RTO they come under
- What LL and DL mean
- What vehicle categories like MCWG, MCWOG and LMV mean
- What some of the questions in the application actually mean
- What they need to prepare before applying

Sarathi Saathi tries to make these things easier to understand in simple language.

## 🚀 What can you do with Sarathi Saathi?

### 1. LL & DL Guidance
Users can choose between:

- Learner's Licence (LL)
- Driving Licence (DL)

### 2. Find Your RTO
Users can enter their PIN code to find their likely RTO/licensing authority.

The current prototype uses mock/sample RTO data.

### 3. Choose Multiple Vehicles
Users can select multiple vehicle categories such as:

- MCWOG – Motor Cycle Without Gear
- MCWG – Motor Cycle With Gear
- LMV – Light Motor Vehicle

Each category is explained in simple words.

### 4. Understand Difficult Questions
Some questions in the driving licence application can be difficult to understand.

Our question explainer helps users understand:

- What the question means
- Why the question is asked
- A simple example

It does not choose the answer for the user.

### 5. English & Hindi
The website supports both:

- English
- Hindi

This makes the information easier to understand for more users.

### 6. Voice Assistance
Users can listen to explanations using browser-based text-to-speech.

### 7. Preparation Checklist
Users get a simple checklist to make sure they are prepared before continuing to the official application.

### 8. Official Parivahan
After understanding and preparing, users can continue to the official Parivahan/Sarathi service to complete the actual application.

## 🛠️ Tech Stack

- HTML
- CSS
- JavaScript
- Vite
- Web Speech API

## 📁 Project Structure

```text
sarathi-saathi/
├── data/
│   ├── question-data.js
│   ├── rto-data.js
│   ├── translations.js
│   └── vehicle-data.js
├── js/
│   ├── app.js
│   └── state.js
├── index.html
├── style.css
├── package.json
└── README.md
