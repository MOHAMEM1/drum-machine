import { useEffect, useState } from 'react';
import './App.css';

// قائمة الأصوات وروابطها والأزرار الخاصة بها
const drumPads = [
  {
    keyTrigger: 'Q',
    id: 'Heater-1',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3'
  },
  {
    keyTrigger: 'W',
    id: 'Heater-2',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3'
  },
  {
    keyTrigger: 'E',
    id: 'Heater-3',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3'
  },
  {
    keyTrigger: 'A',
    id: 'Heater-4',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3'
  },
  {
    keyTrigger: 'S',
    id: 'Clap',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3'
  },
  {
    keyTrigger: 'D',
    id: 'Open-HH',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3'
  },
  {
    keyTrigger: 'Z',
    id: "Kick-n'-Hat",
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3'
  },
  {
    keyTrigger: 'X',
    id: 'Kick',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3'
  },
  {
    keyTrigger: 'C',
    id: 'Closed-HH',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3'
  }
];

function App() {
  const [display, setDisplay] = useState("Drum Machine");

  // دالة لتشغيل الصوت عند الضغط
  const playSound = (key, soundId) => {
    const audio = document.getElementById(key);
    if (audio) {
      audio.currentTime = 0; // إعادة الصوت للبداية
      audio.play(); // تشغيل الصوت
      setDisplay(soundId); // تحديث الشاشة باسم الصوت
    }
  };

  // الاستماع لضغطات لوحة المفاتيح (Keyboard)
  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toUpperCase();
      const pad = drumPads.find(p => p.keyTrigger === key);
      if (pad) {
        playSound(key, pad.id);
        // إضافة تأثير بصري (إضاءة الزر) لحظياً
        const button = document.getElementById(pad.id);
        if(button) {
          button.classList.add('active');
          setTimeout(() => button.classList.remove('active'), 100);
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="container">
      <div id="drum-machine">
        
        {/* شاشة العرض */}
        <div id="display">{display}</div>
        
        {/* الأزرار التسعة */}
        <div className="pad-bank">
          {drumPads.map((pad) => (
            <div
              key={pad.id}
              className="drum-pad"
              id={pad.id}
              onClick={() => playSound(pad.keyTrigger, pad.id)}
            >
              {pad.keyTrigger}
              <audio
                className="clip"
                id={pad.keyTrigger}
                src={pad.url}
              ></audio>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
