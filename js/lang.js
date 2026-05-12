const translations = {
  en: {
    'scan-title': '🔍 Scan Your Plant',
    'scan-desc': 'Upload a clear photo of the affected plant leaf or stem for best results.',
    'upload-title': 'Click or Drag to Upload Plant Photo',
    'upload-hint': 'Supports JPG, PNG — Max 10MB',
    'analyze-btn': '🔬 Analyze Plant Disease',
    'loading-text': 'Analyzing your plant... Please wait',
    'result-title': '🌿 Analysis Result',
    'label-disease': 'Disease Detected',
    'label-severity': 'Severity',
    'label-cause': 'Cause',
    'label-cure': 'Cure & Treatment',
    'label-prevention': 'Prevention Tips',
    'label-fertilizer': 'Recommended Fertilizer',
    'weather-title': '🌦️ Weather Info',
    'weather-btn': '📍 Get My Weather',
    'wl-temp': 'Temperature',
    'wl-humidity': 'Humidity',
    'wl-wind': 'Wind Speed',
    'wl-condition': 'Condition',
    'calendar-title': '🗓️ Crop Calendar',
    'shops-title': '🏪 Nearest Fertilizer Shops',
    'shops-desc': 'Allow location access to find fertilizer and pesticide shops near you.',
    'shops-btn': '📍 Find Shops Near Me',
    'leg-sow': 'Sowing',
    'leg-grow': 'Growing',
    'leg-harvest': 'Harvest',
  },
  kn: {
    'scan-title': '🔍 ನಿಮ್ಮ ಗಿಡವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    'scan-desc': 'ಉತ್ತಮ ಫಲಿತಾಂಶಕ್ಕಾಗಿ ಬಾಧಿತ ಎಲೆ ಅಥವಾ ಕಾಂಡದ ಸ್ಪಷ್ಟ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    'upload-title': 'ಗಿಡದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
    'upload-hint': 'JPG, PNG ಬೆಂಬಲಿತ — ಗರಿಷ್ಠ 10MB',
    'analyze-btn': '🔬 ರೋಗ ವಿಶ್ಲೇಷಿಸಿ',
    'loading-text': 'ನಿಮ್ಮ ಗಿಡವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ... ದಯವಿಟ್ಟು ಕಾಯಿರಿ',
    'result-title': '🌿 ವಿಶ್ಲೇಷಣೆ ಫಲಿತಾಂಶ',
    'label-disease': 'ಪತ್ತೆಯಾದ ರೋಗ',
    'label-severity': 'ತೀವ್ರತೆ',
    'label-cause': 'ಕಾರಣ',
    'label-cure': 'ಚಿಕಿತ್ಸೆ ಮತ್ತು ಪರಿಹಾರ',
    'label-prevention': 'ತಡೆಗಟ್ಟುವಿಕೆ ಸಲಹೆಗಳು',
    'label-fertilizer': 'ಶಿಫಾರಸು ಮಾಡಿದ ಗೊಬ್ಬರ',
    'weather-title': '🌦️ ಹವಾಮಾನ ಮಾಹಿತಿ',
    'weather-btn': '📍 ನನ್ನ ಹವಾಮಾನ ತೋರಿಸಿ',
    'wl-temp': 'ತಾಪಮಾನ',
    'wl-humidity': 'ತೇವಾಂಶ',
    'wl-wind': 'ಗಾಳಿ ವೇಗ',
    'wl-condition': 'ಸ್ಥಿತಿ',
    'calendar-title': '🗓️ ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್',
    'shops-title': '🏪 ಹತ್ತಿರದ ಗೊಬ್ಬರ ಅಂಗಡಿಗಳು',
    'shops-desc': 'ನಿಮ್ಮ ಹತ್ತಿರದ ಅಂಗಡಿಗಳನ್ನು ಹುಡುಕಲು ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ.',
    'shops-btn': '📍 ಹತ್ತಿರದ ಅಂಗಡಿಗಳನ್ನು ಹುಡುಕಿ',
    'leg-sow': 'ಬಿತ್ತನೆ',
    'leg-grow': 'ಬೆಳೆಯುವಿಕೆ',
    'leg-harvest': 'ಕೊಯ್ಲು',
  }
};

let currentLang = 'en';

function toggleLang() {
  currentLang = currentLang === 'en' ? 'kn' : 'en';
  document.getElementById('lang-label').textContent = currentLang === 'en' ? 'EN' : 'ಕನ್ನಡ';
  applyLang();
}

function applyLang() {
  const t = translations[currentLang];
  for (const id in t) {
    const el = document.getElementById(id);
    if (el) el.textContent = t[id];
  }
  const btn = document.getElementById('analyze-btn');
  if (btn) btn.textContent = t['analyze-btn'];
}