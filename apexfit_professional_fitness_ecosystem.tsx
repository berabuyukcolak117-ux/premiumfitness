import React, { useState, useEffect, useRef } from 'react';
import { 
  Flame, Droplet, Footprints, Clock, Trophy, Heart, Dumbbell, 
  Utensils, BarChart2, MessageSquare, Settings, Play, Pause, 
  RotateCcw, ChevronRight, Plus, Search, Calendar, User, 
  Sparkles, Award, TrendingUp, Compass, Volume2, VolumeX, CheckCircle, 
  Apple, Target, Shield, Info, Trash2, Edit2, Share2, Users
} from 'lucide-react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const PRESETS = {
  meals: [
    { id: 'f1', name: 'Yulaf Ezmesi & Muz & Whey', calories: 420, protein: 32, carbs: 58, fat: 8, category: 'Kahvaltı' },
    { id: 'f2', name: 'Izgara Tavuk Göğsü & Esmer Pirinç & Brokoli', calories: 580, protein: 48, carbs: 65, fat: 12, category: 'Öğle Yemeği' },
    { id: 'f3', name: 'Fırın Somon & Kuşkonmaz & Tatlı Patates', calories: 610, protein: 42, carbs: 45, fat: 22, category: 'Akşam Yemeği' },
    { id: 'f4', name: 'Fıstık Ezmeli Protein Bar', calories: 250, protein: 20, carbs: 22, fat: 9, category: 'Atıştırmalık' },
    { id: 'f5', name: 'Yağsız Süzme Yoğurt & Yaban Mersini', calories: 180, protein: 15, carbs: 18, fat: 2, category: 'Atıştırmalık' },
  ],
  workouts: [
    {
      id: 'w1',
      title: 'Hipertrofi Odaklı Göğüs & Kol',
      level: 'Orta Seviye',
      duration: 45,
      calories: 380,
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=300',
      exercises: [
        { name: 'Bench Press', sets: 4, reps: '8-10', rest: 90 },
        { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: 75 },
        { name: 'Cable Crossover', sets: 3, reps: '12-15', rest: 60 },
        { name: 'Barbell Bicep Curl', sets: 4, reps: '10', rest: 75 },
        { name: 'Hammer Curl', sets: 3, reps: '12', rest: 60 }
      ]
    },
    {
      id: 'w2',
      title: 'Tüm Vücut (Fullbody) HIIT Yağ Yakımı',
      level: 'Herkes İçin',
      duration: 30,
      calories: 420,
      image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?auto=format&fit=crop&q=80&w=300',
      exercises: [
        { name: 'Burpees', sets: 4, duration: 40, rest: 20 },
        { name: 'Kettlebell Swing', sets: 4, duration: 40, rest: 20 },
        { name: 'Mountain Climbers', sets: 4, duration: 40, rest: 20 },
        { name: 'Dumbbell Goblet Squat', sets: 4, duration: 40, rest: 20 },
        { name: 'Plank Hold', sets: 4, duration: 45, rest: 15 }
      ]
    },
    {
      id: 'w3',
      title: 'Postür & Esneklik Geliştirici Yoga Flow',
      level: 'Başlangıç',
      duration: 25,
      calories: 120,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=300',
      exercises: [
        { name: 'Aşağı Bakan Köpek', sets: 1, duration: 120, rest: 0 },
        { name: 'Kobra Duruşu', sets: 2, duration: 60, rest: 15 },
        { name: 'Savaşçı II Pozu', sets: 2, duration: 45, rest: 15 },
        { name: 'Çocuk Pozu Dinlenme', sets: 1, duration: 180, rest: 0 }
      ]
    }
  ],
  challenges: [
    { id: 'c1', title: '7 Günlük Su Deposu', desc: 'Her gün en az 3 litre su tüket.', progress: 75, target: 7, current: 5, icon: Droplet, color: 'text-blue-400 bg-blue-500/10' },
    { id: 'c2', title: 'Adım Şampiyonu', desc: 'Haftalık 70.000 adım hedefine ulaş.', progress: 62, target: 70000, current: 43500, icon: Footprints, color: 'text-lime-400 bg-lime-500/10' },
    { id: 'c3', title: 'Demir İrade Kalori Açığı', desc: 'Sıfır kaçamakla 5 gün kalori hedefinde kal.', progress: 40, target: 5, current: 2, icon: Target, color: 'text-orange-400 bg-orange-500/10' }
  ],
  analyticsData: [
    { day: 'Pzt', yakılan: 420, alınan: 1850, su: 2800, adim: 11200 },
    { day: 'Sal', yakılan: 510, alınan: 1950, su: 3100, adim: 12400 },
    { day: 'Çar', yakılan: 300, alınan: 2100, su: 2500, adim: 8900 },
    { day: 'Per', yakılan: 620, alınan: 1750, su: 3400, adim: 14100 },
    { day: 'Cum', yakılan: 450, alınan: 1900, su: 3000, adim: 10800 },
    { day: 'Cmt', yakılan: 200, alınan: 2400, su: 2000, adim: 7500 },
    { day: 'Paz', yakılan: 350, alınan: 1800, su: 3200, adim: 9500 },
  ],
  macroRatios: [
    { name: 'Protein', value: 160, color: '#10B981' },
    { name: 'Karbonhidrat', value: 200, color: '#3B82F6' },
    { name: 'Yağ', value: 65, color: '#F59E0B' }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('dark'); // dark / light
  
  // Dashboard Metrics state
  const [caloriesEaten, setCaloriesEaten] = useState(1450);
  const [caloriesBurned, setCaloriesBurned] = useState(380);
  const [waterIntake, setWaterIntake] = useState(2250); // ml
  const [steps, setSteps] = useState(9840);
  const [sleep, setSleep] = useState(7.2); // hours
  const [userWeight, setUserWeight] = useState(78.5); // kg
  
  // Target states
  const [targetCalories, setTargetCalories] = useState(2100);
  const [targetWater, setTargetWater] = useState(3000);
  const [targetSteps, setTargetSteps] = useState(10000);

  // Meal Log State
  const [mealLog, setMealLog] = useState([
    { id: 1, name: 'Klasik Yulaf Lapası', calories: 350, protein: 18, carbs: 45, fat: 6, category: 'Kahvaltı' },
    { id: 2, name: 'Izgara Tavuk Salata', calories: 480, protein: 42, carbs: 12, fat: 14, category: 'Öğle Yemeği' },
    { id: 3, name: 'Elma & Fıstık Ezmesi', calories: 210, protein: 6, carbs: 24, fat: 8, category: 'Atıştırmalık' }
  ]);
  const [foodSearch, setFoodSearch] = useState('');
  const [customFoodName, setCustomFoodName] = useState('');
  const [customFoodCal, setCustomFoodCal] = useState('');
  const [customFoodProtein, setCustomFoodProtein] = useState('');
  const [customFoodCarb, setCustomFoodCarb] = useState('');
  const [customFoodFat, setCustomFoodFat] = useState('');
  const [selectedMealCategory, setSelectedMealCategory] = useState('Kahvaltı');

  // Workout Tracker State
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [exerciseTimer, setExerciseTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [completedWorkoutsCount, setCompletedWorkoutsCount] = useState(14);
  const [toastMessage, setToastMessage] = useState('');

  // AI Coach state
  const [aiChat, setAiChat] = useState([
    { role: 'model', parts: [{ text: 'Selam şampiyon! Ben Apex AI Fitness Koçun. Kas kazanımı, yağ yakımı, kişiselleştirilmiş program tasarımı ya da bugün ne yemen gerektiği hakkında sorularını yanıtlamaya hazırım. Nasıl yardımcı olabilirim?' }] }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Settings & Profile State
  const [profileName, setProfileName] = useState('Can Demir');
  const [profileGoal, setProfileGoal] = useState('Yağ Yakımı & Kondisyon');
  const [profileAge, setProfileAge] = useState(26);
  const [profileHeight, setProfileHeight] = useState(182);

  // Heart rate simulator
  const [heartRate, setHeartRate] = useState(72);

  const audioContextRef = useRef(null);

  const triggerBeep = (freq = 440, duration = 0.1) => {
    if (!soundEnabled) return;
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.log("Audio not supported or initialized yet", e);
    }
  };

  // Heart Rate Simulation Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(prev => {
        if (isWorkoutActive && isTimerRunning) {
          return Math.min(160, Math.max(110, prev + Math.floor(Math.random() * 5) - 2));
        } else {
          return Math.min(85, Math.max(62, prev + Math.floor(Math.random() * 3) - 1));
        }
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isWorkoutActive, isTimerRunning]);

  // General timers
  useEffect(() => {
    let interval = null;
    if (isWorkoutActive && isTimerRunning) {
      interval = setInterval(() => {
        setWorkoutTimer(prev => prev + 1);
        setExerciseTimer(prev => {
          if (prev > 0) {
            if (prev === 4 || prev === 3 || prev === 2) {
              triggerBeep(600, 0.1); // Countdown beeps
            } else if (prev === 1) {
              triggerBeep(1200, 0.3); // Final go beep
            }
            return prev - 1;
          }
          return 0;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive, isTimerRunning]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const handleSendMessage = async () => {
    if (!aiInput.trim()) return;
    const userMessage = aiInput;
    setAiChat(prev => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setAiInput('');
    setIsAiLoading(true);

    try {
      const apiKey = ""; // Canvas handles API key automatically in runtime
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      
      const systemPrompt = `Sen profesyonel, sertifikalı bir kişisel spor antrenörü ve spor diyetisyenisin. Adın 'Apex AI'. Kullanıcılara yüksek motivasyonlu, tamamen bilimsel araştırmalara dayalı, net ve uygulanabilir tavsiyeler verirsin. Yanıtlarını Türkçe dilinde yaz. Yanıtlarında önemli kelimeleri kalın yaz, maddeler ve listeler kullanarak son derece şık bir markdown formatı sağla.`;

      const chatHistoryForAPI = aiChat.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.parts[0].text }]
      }));

      chatHistoryForAPI.push({ role: 'user', parts: [{ text: userMessage }] });

      const payload = {
        contents: chatHistoryForAPI,
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        }
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const aiResponseText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Harika bir gelişim gösteriyorsun! Bağlantı kuramadım ama antrenmanına kararlılıkla devam et.";
      
      setAiChat(prev => [...prev, { role: 'model', parts: [{ text: aiResponseText }] }]);
    } catch (error) {
      console.error("AI Error:", error);
      setAiChat(prev => [...prev, { role: 'model', parts: [{ text: "Küçük bir teknik aksaklık oldu şampiyon, ancak antrenman ve makrolarında hedeflerinden sapma! Lütfen tekrar dene." }] }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAddCustomFood = (e) => {
    e.preventDefault();
    if (!customFoodName || !customFoodCal) {
      showToast("Lütfen yemek adı ve kalori bilgilerini eksiksiz girin.");
      return;
    }
    const newFood = {
      id: Date.now(),
      name: customFoodName,
      calories: parseInt(customFoodCal),
      protein: parseInt(customFoodProtein) || 0,
      carbs: parseInt(customFoodCarb) || 0,
      fat: parseInt(customFoodFat) || 0,
      category: selectedMealCategory
    };
    setMealLog(prev => [newFood, ...prev]);
    setCaloriesEaten(prev => prev + newFood.calories);
    showToast(`${newFood.name} başarıyla günlüğe eklendi!`);
    
    // Reset form
    setCustomFoodName('');
    setCustomFoodCal('');
    setCustomFoodProtein('');
    setCustomFoodCarb('');
    setCustomFoodFat('');
  };

  const handleAddPresetMeal = (preset) => {
    const newLog = { ...preset, id: Date.now() };
    setMealLog(prev => [newLog, ...prev]);
    setCaloriesEaten(prev => prev + preset.calories);
    showToast(`${preset.name} günlüğe eklendi! 🔥`);
  };

  const handleDeleteMeal = (id, calories) => {
    setMealLog(prev => prev.filter(m => m.id !== id));
    setCaloriesEaten(prev => Math.max(0, prev - calories));
    showToast("Yiyecek günlüğünden kaldırıldı.");
  };

  const handleStartWorkout = (workout) => {
    setSelectedWorkout(workout);
    setIsWorkoutActive(true);
    setCurrentExerciseIndex(0);
    setWorkoutTimer(0);
    setExerciseTimer(workout.exercises[0].duration || 60);
    setIsTimerRunning(true);
    triggerBeep(880, 0.4);
    showToast(`${workout.title} antrenmanı başladı!`);
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < selectedWorkout.exercises.length - 1) {
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      const nextEx = selectedWorkout.exercises[nextIndex];
      setExerciseTimer(nextEx.duration || 60);
      triggerBeep(1000, 0.2);
    } else {
      // Workout Finished
      setIsWorkoutActive(false);
      setIsTimerRunning(false);
      setCompletedWorkoutsCount(prev => prev + 1);
      setCaloriesBurned(prev => prev + selectedWorkout.calories);
      triggerBeep(1500, 0.6);
      showToast(`Tebrikler! ${selectedWorkout.title} antrenmanını tamamladın ve ${selectedWorkout.calories} kcal yaktın! 🏆`);
      setSelectedWorkout(null);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#090D16] text-gray-100' : 'bg-gray-50 text-gray-900'} transition-colors duration-300 flex flex-col font-sans`}>
      
      {/* Premium Ambient Glow backgrounds (Dark Mode Only) */}
      {theme === 'dark' && (
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-[120px] pointer-events-none" />
      )}
      {theme === 'dark' && (
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-lime-500 text-black font-semibold px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce border border-lime-300">
          <Sparkles size={20} className="animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${theme === 'dark' ? 'bg-[#090D16]/80 border-white/5' : 'bg-white/80 border-gray-200'} transition-all`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lime-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-lime-500/20">
              <Dumbbell className="text-black" size={22} />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-wider bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">APEXFIT</span>
              <span className="text-[10px] block font-bold text-gray-400 tracking-widest leading-none">ECOSYSTEM</span>
            </div>
          </div>

          {/* Quick Metrics Bar in Header */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-xs">
              <Heart className="text-red-500 animate-pulse" size={14} />
              <span>HR: <strong className="font-mono text-sm">{heartRate}</strong> bpm</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-xs">
              <Flame className="text-orange-500" size={14} />
              <span>Aktif Kalori: <strong className="font-mono text-sm">{caloriesBurned}</strong> kcal</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-xs">
              <CheckCircle className="text-lime-400" size={14} />
              <span>Seri: <strong className="font-mono text-sm">12 gün</strong> 🔥</span>
            </div>
          </div>

          {/* User Controls & Theme toggle */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-xl transition-all ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10 text-lime-400' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'}`}
              title="Temayı Değiştir"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 flex items-center justify-center font-bold text-black text-sm">
                CD
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold leading-none">{profileName}</p>
                <span className="text-[10px] text-gray-400 leading-none">{profileGoal}</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Subheader Navigation */}
      <nav className={`sticky top-16 z-30 border-b overflow-x-auto ${theme === 'dark' ? 'bg-[#0D1321]/90 border-white/5' : 'bg-white border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 flex space-x-2 md:space-x-4 py-2 justify-start lg:justify-center">
          {[
            { id: 'dashboard', label: 'Özet Panel', icon: BarChart2 },
            { id: 'workout', label: 'Antrenman', icon: Dumbbell },
            { id: 'nutrition', label: 'Beslenme', icon: Utensils },
            { id: 'analytics', label: 'Analizler', icon: TrendingUp },
            { id: 'ai-coach', label: 'Apex AI Koç', icon: Sparkles },
            { id: 'community', label: 'Meydan Okumalar', icon: Trophy },
            { id: 'settings', label: 'Ayarlar', icon: Settings }
          ].map(tab => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-lime-500 to-emerald-500 text-black shadow-lg shadow-lime-500/20 font-bold scale-105' 
                    : theme === 'dark' ? 'text-gray-400 hover:bg-white/5 hover:text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                }`}
              >
                <IconComp size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Quick Hero Banner */}
            <div className="bg-gradient-to-r from-lime-900/30 to-emerald-950/20 border border-lime-500/20 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-xl">
              <div className="relative z-10 space-y-2">
                <span className="text-lime-400 font-bold tracking-widest text-xs uppercase bg-lime-500/10 px-3 py-1 rounded-full">BUGÜNKÜ DURUMUN</span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-white">Harika gidiyorsun, {profileName}!</h1>
                <p className="text-sm text-gray-300 max-w-xl">Haftalık hedeflerine ulaşmak için bugün 210 kcal daha yakıp 1.2 litre daha su içmelisin. Haydi, enerjini koru!</p>
              </div>
              <button 
                onClick={() => setActiveTab('workout')}
                className="relative z-10 bg-lime-400 text-black hover:bg-lime-300 font-bold px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg hover:shadow-lime-400/30 transition-all text-sm whitespace-nowrap"
              >
                <Play size={16} fill="currentColor" /> Antrenman Başlat
              </button>
              <div className="absolute right-0 bottom-0 top-0 opacity-10 pointer-events-none select-none">
                <Dumbbell size={250} className="transform rotate-12 translate-x-20 translate-y-10" />
              </div>
            </div>

            {/* Daily Ring Overview Grids */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Calories Ring */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-lg flex items-center justify-between`}>
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">KALORİ (ALINAN/HEDEF)</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-white">{caloriesEaten}</span>
                    <span className="text-xs text-gray-400">/ {targetCalories} kcal</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-lime-400 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, (caloriesEaten/targetCalories)*100)}%` }} />
                  </div>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                  <Flame className="text-orange-500 animate-pulse" size={28} />
                </div>
              </div>

              {/* Water Intake */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-lg`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">SU TÜKETİMİ</span>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                    <Droplet className="text-blue-400" size={20} />
                  </div>
                </div>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-2xl font-black text-white">{waterIntake}</span>
                  <span className="text-xs text-gray-400">/ {targetWater} ml</span>
                </div>
                <div className="flex gap-2 items-center">
                  <button 
                    onClick={() => { setWaterIntake(p => p + 250); triggerBeep(400, 0.15); showToast("250ml Su Eklendi! 💧"); }}
                    className="flex-1 bg-blue-500/15 hover:bg-blue-500/30 text-blue-300 font-bold text-xs py-2 rounded-xl transition-all"
                  >
                    +250ml Ekle
                  </button>
                  <button 
                    onClick={() => { setWaterIntake(p => p + 500); triggerBeep(500, 0.2); showToast("500ml Su Eklendi! 💧"); }}
                    className="flex-1 bg-blue-500/25 hover:bg-blue-500/40 text-blue-200 font-bold text-xs py-2 rounded-xl transition-all"
                  >
                    +500ml (1 Şişe)
                  </button>
                </div>
              </div>

              {/* Steps */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-lg flex items-center justify-between`}>
                <div className="space-y-2 flex-1">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">GÜNLÜK ADIM</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-white">{steps.toLocaleString()}</span>
                    <span className="text-xs text-gray-400">/ {targetSteps}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-emerald-400 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, (steps/targetSteps)*100)}%` }} />
                  </div>
                  <button 
                    onClick={() => { setSteps(p => p + 1500); triggerBeep(450, 0.1); }}
                    className="text-[10px] bg-white/5 hover:bg-white/10 text-emerald-400 font-bold px-2.5 py-1 rounded-lg border border-white/5 transition-all"
                  >
                    +1500 Adım (Yürüyüş Simüle Et)
                  </button>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <Footprints className="text-emerald-400" size={28} />
                </div>
              </div>

              {/* Sleep Hours */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-lg flex items-center justify-between`}>
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">UYKU KALİTESİ</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-white">{sleep}</span>
                    <span className="text-xs text-gray-400">saat (Verimli)</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                    <CheckCircle size={12} /> Hedeflenen uykunun %92'si
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Clock className="text-indigo-400" size={28} />
                </div>
              </div>

            </div>

            {/* Interactive Section Split: Activity Logs & Dynamic Challenges */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Daily Activity Calendar / Heatmap preview */}
              <div className={`lg:col-span-2 p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-6`}>
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white">Haftalık Kondisyon Gelişimi</h3>
                    <p className="text-xs text-gray-400">Aktif olarak yakılan kalori ve alınan besin dengesi karşılaştırması</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-xs text-lime-400 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-lime-400 block" /> Alınan Kcal
                    </span>
                    <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block" /> Yakılan Kcal
                    </span>
                  </div>
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={PRESETS.analyticsData}>
                      <defs>
                        <linearGradient id="colorAlinan" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#84CC16" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#84CC16" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorYakilan" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" opacity={0.1} />
                      <XAxis dataKey="day" stroke="#666" fontSize={11} />
                      <YAxis stroke="#666" fontSize={11} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#111827', 
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          color: '#fff'
                        }} 
                      />
                      <Area type="monotone" dataKey="alınan" name="Alınan Kalori" stroke="#84CC16" fillOpacity={1} fill="url(#colorAlinan)" strokeWidth={2} />
                      <Area type="monotone" dataKey="yakılan" name="Yakılan Kalori" stroke="#10B981" fillOpacity={1} fill="url(#colorYakilan)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Active Challenges Block */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-6`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Meydan Okumalar</h3>
                  <button onClick={() => setActiveTab('community')} className="text-xs text-lime-400 font-bold flex items-center gap-1 hover:underline">
                    Tümünü Gör <ChevronRight size={14} />
                  </button>
                </div>

                <div className="space-y-4">
                  {PRESETS.challenges.map(ch => {
                    const Icon = ch.icon;
                    return (
                      <div key={ch.id} className="bg-white/5 p-4 rounded-2xl border border-white/5 flex gap-4 items-center">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${ch.color}`}>
                          <Icon size={24} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between">
                            <span className="text-sm font-bold text-white">{ch.title}</span>
                            <span className="text-xs text-lime-400 font-semibold">{ch.progress}%</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-1.5">
                            <div className="bg-gradient-to-r from-lime-400 to-emerald-400 h-1.5 rounded-full" style={{ width: `${ch.progress}%` }} />
                          </div>
                          <p className="text-[10px] text-gray-400">{ch.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}

        {}
        {activeTab === 'workout' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Quick Stats Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Apex Profesyonel Antrenman Laboratuvarı</h2>
                <p className="text-sm text-gray-400">Hedeflerine ve fiziksel durumuna göre özenle tasarlanmış premium programlar.</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
                  <span className="text-xs text-gray-400 block">Tamamlanan</span>
                  <span className="text-lg font-bold text-white">{completedWorkoutsCount} Seans</span>
                </div>
                <div className="bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
                  <span className="text-xs text-gray-400 block">Ses / Seslendirme</span>
                  <button 
                    onClick={() => { setSoundEnabled(!soundEnabled); triggerBeep(440, 0.15); }} 
                    className={`text-sm font-bold flex items-center gap-1.5 ${soundEnabled ? 'text-lime-400' : 'text-gray-400'}`}
                  >
                    {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                    {soundEnabled ? "Aktif" : "Sessiz"}
                  </button>
                </div>
              </div>
            </div>

            {/* Active Workout Screen Overlay style */}
            {isWorkoutActive && selectedWorkout ? (
              <div className="bg-gradient-to-b from-[#131B2E] to-[#0A0E1A] border-2 border-lime-400/30 rounded-3xl p-6 md:p-8 space-y-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-lime-500/10 rounded-full blur-[80px]" />
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/10">
                  <div className="space-y-1">
                    <span className="text-xs bg-lime-400 text-black font-bold px-3 py-1 rounded-full uppercase tracking-wider">Şu Anki Antrenman</span>
                    <h3 className="text-2xl font-black text-white">{selectedWorkout.title}</h3>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setIsTimerRunning(!isTimerRunning)} 
                      className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-2 text-sm transition-all shadow-lg ${
                        isTimerRunning ? 'bg-orange-500 hover:bg-orange-400 text-white' : 'bg-lime-400 hover:bg-lime-300 text-black'
                      }`}
                    >
                      {isTimerRunning ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                      {isTimerRunning ? "Duraklat" : "Devam Et"}
                    </button>
                    <button 
                      onClick={() => { setIsWorkoutActive(false); setSelectedWorkout(null); }} 
                      className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-6 py-3 rounded-2xl font-bold text-sm"
                    >
                      Antrenmanı Bitir
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left panel: Excercise details & Progress list */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-3">
                      <h4 className="text-lg font-bold text-gray-300">Sıradaki Hareketler ({currentExerciseIndex + 1}/{selectedWorkout.exercises.length})</h4>
                      <div className="space-y-3">
                        {selectedWorkout.exercises.map((ex, idx) => {
                          const isCurrent = idx === currentExerciseIndex;
                          const isPassed = idx < currentExerciseIndex;
                          return (
                            <div 
                              key={idx} 
                              className={`p-4 rounded-2xl flex justify-between items-center transition-all ${
                                isCurrent 
                                  ? 'bg-lime-400/10 border-l-4 border-lime-400 border border-white/5' 
                                  : isPassed ? 'opacity-40 bg-white/5' : 'bg-white/5'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                  isCurrent ? 'bg-lime-400 text-black' : 'bg-white/10 text-white'
                                }`}>
                                  {idx + 1}
                                </div>
                                <span className={`font-bold ${isCurrent ? 'text-white text-lg' : 'text-gray-300'}`}>{ex.name}</span>
                              </div>
                              <div className="text-right text-xs">
                                <span className="font-semibold text-gray-400 block">Set x Tekrar / Süre</span>
                                <span className="text-sm font-bold text-lime-400">{ex.sets ? `${ex.sets} Set x ${ex.reps}` : `${ex.duration} sn`}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Panel: Interactive Active Timers, Heart Rate, Controls */}
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col justify-between space-y-6 text-center">
                    
                    <div className="space-y-2">
                      <span className="text-xs text-gray-400 uppercase tracking-widest block font-bold">Toplam Antrenman Süresi</span>
                      <div className="text-4xl font-mono font-black text-lime-400">
                        {formatTime(workoutTimer)}
                      </div>
                    </div>

                    <div className="space-y-4 py-6 border-y border-white/10 relative">
                      <span className="text-xs text-gray-400 uppercase tracking-widest block font-bold">Aktif Hareket Sayacı</span>
                      <div className="text-6xl font-mono font-black text-white select-none">
                        {exerciseTimer} <span className="text-lg text-gray-400">sn</span>
                      </div>
                      
                      {/* Heart Rate Indicator inside Exercise tracking */}
                      <div className="flex items-center justify-center gap-2 bg-[#ff4a4a]/10 border border-[#ff4a4a]/20 px-4 py-2 rounded-xl max-w-[200px] mx-auto">
                        <Heart className="text-[#ff4a4a] animate-pulse" size={18} fill="currentColor" />
                        <div>
                          <span className="text-xs text-gray-400 block leading-none">NABIZ</span>
                          <span className="text-lg font-bold font-mono text-white leading-none">{heartRate} bpm</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button 
                        onClick={handleNextExercise}
                        className="w-full bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-300 hover:to-emerald-400 text-black font-extrabold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl hover:shadow-lime-500/20 transition-all"
                      >
                        Hareketi Tamamla / Sonraki <ChevronRight size={18} />
                      </button>
                      <button 
                        onClick={() => { setExerciseTimer(prev => prev + 30); triggerBeep(550, 0.2); }}
                        className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-2.5 rounded-xl text-xs transition-all"
                      >
                        Süreye +30 Saniye Ekle
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            ) : (
              /* Workout Select Screen */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PRESETS.workouts.map(workout => (
                  <div key={workout.id} className={`rounded-3xl overflow-hidden border ${
                    theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'
                  } shadow-xl hover:scale-[1.02] transition-all flex flex-col justify-between`}>
                    
                    <div className="relative h-48">
                      <img src={workout.image} alt={workout.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <span className="text-xs bg-lime-400 text-black font-extrabold px-2.5 py-1 rounded-lg">
                          {workout.level}
                        </span>
                        <div className="text-right">
                          <span className="text-xs text-lime-400 block font-bold">{workout.duration} Dk</span>
                          <span className="text-[10px] text-gray-300">{workout.calories} kcal Yakım</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h4 className="text-lg font-bold text-white">{workout.title}</h4>
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Antrenman Programı:</p>
                        <ul className="text-xs text-gray-300 space-y-1.5 list-disc pl-4">
                          {workout.exercises.map((ex, idx) => (
                            <li key={idx}>
                              <strong>{ex.name}</strong> - {ex.sets ? `${ex.sets} Set x ${ex.reps}` : `${ex.duration} sn`}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button 
                        onClick={() => handleStartWorkout(workout)}
                        className="w-full mt-6 bg-lime-400 text-black hover:bg-lime-300 font-black py-3 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-lime-400/20"
                      >
                        <Play size={16} fill="currentColor" /> Antrenmanı Başlat
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {}
        {activeTab === 'nutrition' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Apex Akıllı Beslenme Günlüğü</h2>
                <p className="text-sm text-gray-400">Makro besin dengeni takip et, yediklerini kaydet ve formunu koru.</p>
              </div>
              <div className="bg-lime-500/10 border border-lime-500/20 px-4 py-2.5 rounded-2xl flex items-center gap-3">
                <Apple className="text-lime-400" size={24} />
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Bugün Tüketilen Kalori</span>
                  <span className="text-lg font-black text-lime-400">{caloriesEaten} / {targetCalories} kcal</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Add Custom/Preset food interface */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Search & Add presets */}
                <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Search size={18} className="text-lime-400" /> Sık Tercih Edilen Premium Menüler
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PRESETS.meals.map(preset => (
                      <div 
                        key={preset.id} 
                        onClick={() => handleAddPresetMeal(preset)}
                        className="bg-white/5 hover:bg-lime-500/10 hover:border-lime-500/30 p-4 rounded-2xl border border-white/5 cursor-pointer transition-all flex justify-between items-center"
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-0.5 rounded-full">{preset.category}</span>
                          <h4 className="text-sm font-bold text-white">{preset.name}</h4>
                          <span className="text-xs text-gray-400">P: {preset.protein}g | K: {preset.carbs}g | Y: {preset.fat}g</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-extrabold text-lime-400 block">+{preset.calories}</span>
                          <span className="text-[10px] text-gray-400">kcal</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Custom Food Creation Form */}
                <form onSubmit={handleAddCustomFood} className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Plus size={18} className="text-lime-400" /> Kendi Özel Yiyeceğini Oluştur & Ekle
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Yiyecek / Öğün Adı</label>
                      <input 
                        type="text" 
                        placeholder="Örn: Haşlanmış Yumurta ve Domates" 
                        value={customFoodName}
                        onChange={e => setCustomFoodName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Öğün Kategorisi</label>
                      <select 
                        value={selectedMealCategory}
                        onChange={e => setSelectedMealCategory(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400"
                      >
                        <option value="Kahvaltı" className="bg-[#0E1525]">Kahvaltı</option>
                        <option value="Öğle Yemeği" className="bg-[#0E1525]">Öğle Yemeği</option>
                        <option value="Akşam Yemeği" className="bg-[#0E1525]">Akşam Yemeği</option>
                        <option value="Atıştırmalık" className="bg-[#0E1525]">Atıştırmalık</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Kalori (kcal)</label>
                      <input 
                        type="number" 
                        placeholder="Örn: 250" 
                        value={customFoodCal}
                        onChange={e => setCustomFoodCal(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Protein (g)</label>
                      <input 
                        type="number" 
                        placeholder="Örn: 15" 
                        value={customFoodProtein}
                        onChange={e => setCustomFoodProtein(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Karbonhidrat (g)</label>
                      <input 
                        type="number" 
                        placeholder="Örn: 30" 
                        value={customFoodCarb}
                        onChange={e => setCustomFoodCarb(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Yağ (g)</label>
                      <input 
                        type="number" 
                        placeholder="Örn: 8" 
                        value={customFoodFat}
                        onChange={e => setCustomFoodFat(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-lime-400 text-black hover:bg-lime-300 font-bold py-3 rounded-xl text-sm transition-all shadow-lg hover:shadow-lime-400/10"
                  >
                    Özel Öğünü Kaydet & Günlüğe Ekle
                  </button>
                </form>

              </div>

              {/* Today's Log & Macros visualization */}
              <div className="space-y-6">
                
                {/* Micro / Macro ratios chart visualization */}
                <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider text-center">Günlük Makro Dengesi</h3>
                  
                  <div className="h-48 flex justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PRESETS.macroRatios}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {PRESETS.macroRatios.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="space-y-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1" />
                      <span className="text-gray-400 block">Protein</span>
                      <strong className="text-white">160g / Hedef</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="w-2 h-2 rounded-full bg-blue-500 inline-block mr-1" />
                      <span className="text-gray-400 block">Karbonhidrat</span>
                      <strong className="text-white">200g / Hedef</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="w-2 h-2 rounded-full bg-orange-500 inline-block mr-1" />
                      <span className="text-gray-400 block">Yağ</span>
                      <strong className="text-white">65g / Hedef</strong>
                    </div>
                  </div>
                </div>

                {/* Today's meals listing */}
                <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Bugün Yenenler</h3>
                    <span className="text-xs bg-white/5 text-lime-400 px-2 py-1 rounded-lg border border-white/5 font-mono">{mealLog.length} Öğün</span>
                  </div>

                  <div className="space-y-3 max-h-72 overflow-y-auto">
                    {mealLog.length === 0 ? (
                      <div className="text-center py-6 text-gray-500 text-xs">
                        Bugün henüz yiyecek eklenmedi.
                      </div>
                    ) : (
                      mealLog.map(meal => (
                        <div key={meal.id} className="bg-white/5 p-3.5 rounded-xl border border-white/5 flex justify-between items-center">
                          <div className="space-y-0.5">
                            <span className="text-[9px] bg-lime-400/10 text-lime-400 px-1.5 py-0.5 rounded font-bold uppercase">{meal.category}</span>
                            <h4 className="text-xs font-bold text-white">{meal.name}</h4>
                            <span className="text-[10px] text-gray-400">P:{meal.protein}g K:{meal.carbs}g Y:{meal.fat}g</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-white">{meal.calories} kcal</span>
                            <button 
                              onClick={() => handleDeleteMeal(meal.id, meal.calories)}
                              className="p-1.5 hover:bg-red-500/10 text-red-400 rounded-lg transition-all"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Performans & Sağlık Analizleri</h2>
              <p className="text-sm text-gray-400">Fiziksel gelişimini ve alışkanlık verilerini gelişmiş grafiklerle görüntüle.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Weight transformation & Body Fat */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Vücut Ağırlığı Değişimi</h3>
                  <span className="text-xs bg-lime-400/15 text-lime-400 px-2.5 py-1 rounded-lg font-mono">Hedef: 75 kg</span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { week: '1. Hafta', kg: 81.2 },
                      { week: '2. Hafta', kg: 80.5 },
                      { week: '3. Hafta', kg: 79.8 },
                      { week: '4. Hafta', kg: 78.5 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="week" stroke="#666" />
                      <YAxis stroke="#666" domain={[70, 85]} />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="kg" name="Kilo" stroke="#84CC16" fill="#84CC16" fillOpacity={0.15} strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Water & Hydration Stats */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                <h3 className="text-lg font-bold text-white">Günlük Su Tüketim Raporu</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={PRESETS.analyticsData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="day" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
                      <Bar dataKey="su" name="Su (ml)" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Step counter analytics */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4 lg:col-span-2`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Haftalık Adım Performansı</h3>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <TrendingUp size={14} /> Haftalık ortalama: 11,328 adım/gün
                  </span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={PRESETS.analyticsData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="day" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
                      <Line type="monotone" dataKey="adim" name="Adım" stroke="#10B981" strokeWidth={3} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

          </div>
        )}

        {}
        {activeTab === 'ai-coach' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-lime-400 to-emerald-400 flex items-center justify-center text-black">
                  <Sparkles size={24} className="animate-pulse" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white">Apex AI Kişisel Koçu</h2>
                  <p className="text-sm text-gray-400">Yapay zeka destekli, tamamen kişiselleştirilmiş fitness ve beslenme bilimcisi.</p>
                </div>
              </div>
              <div className="bg-lime-500/10 border border-lime-500/20 px-3 py-1.5 rounded-xl text-xs text-lime-400 font-bold">
                7/24 Aktif & Kişiselleştirilmiş
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* Quick Prompt Cards */}
              <div className="space-y-4">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Hızlı Soru Kalıpları</span>
                {[
                  { title: "Yağ Yakımını Nasıl Hızlandırırım?", prompt: "Vücut yağ yakımını hızlandırmak için en bilimsel yaklaşımlar nelerdir? Antrenman ve beslenmede ne yapmalıyım?" },
                  { title: "Bana Özel Hipertrofi Programı", prompt: "Haftada 3 gün antrenman yapabilen biri için kas hipertrofisi odaklı fullbody program tasarımı yapar mısın?" },
                  { title: "Spordan Sonra Ne Yemeliyim?", prompt: "Ağır bir antrenman sonrasında kas onarımını en üst seviyeye çıkarmak için örnek bir protein ve karbonhidrat zengin öğün hazırlar mısın?" },
                  { title: "Zayıflamak için Kalori Açığı Hesaplama", prompt: "Zayıflamak istiyorum. Yaşım 26, kilom 78, boyum 182. Günlük kalori açığımı ve makro hedeflerimi hesaplar mısın?" }
                ].map((qp, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setAiInput(qp.prompt)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all text-xs ${
                      theme === 'dark' ? 'bg-[#0E1525] border-white/5 hover:bg-white/10 text-gray-200' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-800'
                    }`}
                  >
                    <strong className="text-lime-400 block mb-1">{qp.title}</strong>
                    <span className="line-clamp-2 text-gray-400">{qp.prompt}</span>
                  </button>
                ))}
              </div>

              {/* Chat area */}
              <div className="lg:col-span-3 flex flex-col h-[600px] rounded-3xl border border-white/10 overflow-hidden bg-gradient-to-b from-[#0E1525] to-[#080B13] shadow-2xl">
                
                {/* Chat header */}
                <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-lime-400 block animate-ping" />
                    <span className="text-sm font-bold text-white">Apex AI Chat Session</span>
                  </div>
                  <button 
                    onClick={() => setAiChat([{ role: 'model', parts: [{ text: "Sıfırlandık şampiyon! Sormak istediğin yeni soruyu yazabilirsin." }] }])}
                    className="text-xs bg-white/5 hover:bg-white/10 text-gray-400 px-3 py-1.5 rounded-lg border border-white/5"
                  >
                    Sohbeti Temizle
                  </button>
                </div>

                {/* Messages scrollarea */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6">
                  {aiChat.map((msg, index) => {
                    const isModel = msg.role === 'model';
                    return (
                      <div key={index} className={`flex ${isModel ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-2xl p-4 rounded-2xl text-sm leading-relaxed ${
                          isModel 
                            ? 'bg-white/5 text-gray-100 rounded-tl-none border border-white/5' 
                            : 'bg-gradient-to-r from-lime-400 to-emerald-500 text-black font-medium rounded-tr-none'
                        }`}>
                          <span className="text-[10px] uppercase font-bold block mb-1 opacity-60">
                            {isModel ? 'Apex AI Fitness Koçu' : 'Sen'}
                          </span>
                          <div className="whitespace-pre-wrap">
                            {/* Simple text formatting since we are not loading a markdown library */}
                            {msg.parts[0].text}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {isAiLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white/5 p-4 rounded-2xl text-sm border border-white/5 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-lime-400 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-lime-400 animate-bounce delay-100" />
                        <span className="w-2 h-2 rounded-full bg-lime-400 animate-bounce delay-200" />
                        <span className="text-xs text-gray-400">Apex AI analiz ediyor...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Message input area */}
                <div className="p-4 bg-white/5 border-t border-white/10 flex gap-3">
                  <input 
                    type="text" 
                    placeholder="Egzersiz formu, diyet listesi ya da dinlenme önerileri sorun..."
                    value={aiInput}
                    onChange={e => setAiInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-lime-400 text-white"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={isAiLoading}
                    className="bg-lime-400 hover:bg-lime-300 disabled:opacity-50 text-black font-extrabold px-6 py-3 rounded-2xl text-sm transition-all shadow-lg hover:shadow-lime-400/20 whitespace-nowrap"
                  >
                    Gönder
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {}
        {activeTab === 'community' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Global Meydan Okumalar & Liderlik</h2>
              <p className="text-sm text-gray-400">Topluluk ile birlikte yarışın, hedeflerinize ulaşıp prestijli rozetler kazanın.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Challenge cards */}
              <div className="lg:col-span-2 space-y-6">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Aktif Kulüp Yarışmaları</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { id: 1, title: "10K Adım Kulübü", members: 1420, daysLeft: 3, prize: "Adım Şampiyonu Rozeti", target: "Hergün minimum 10.000 adım at.", joined: true },
                    { id: 2, title: "Yoğun HIIT Haftası", members: 890, daysLeft: 5, prize: "Yüksek Kalori Yakıcı Madalyası", target: "Haftada 3 gün HIIT antrenmanı tamamla.", joined: false },
                    { id: 3, title: "Zinde Sabah Koşucuları", members: 640, daysLeft: 2, prize: "Erken Kuş Rozeti", target: "Sabah 06:00 - 08:00 arası 5km koşu tamamla.", joined: false },
                    { id: 4, title: "Şekersiz 14 Gün", members: 2150, daysLeft: 12, prize: "Saf İrade Altın Madalyası", target: "14 gün boyunca işlenmiş şeker tüketme.", joined: true }
                  ].map(ch => (
                    <div key={ch.id} className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4`}>
                      <div className="flex justify-between items-start">
                        <h4 className="text-lg font-bold text-white">{ch.title}</h4>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          ch.joined ? 'bg-lime-400/20 text-lime-400' : 'bg-white/10 text-gray-400'
                        }`}>
                          {ch.joined ? 'Katıldın' : 'Açık'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">{ch.target}</p>
                      
                      <div className="grid grid-cols-2 gap-4 text-xs border-y border-white/5 py-3">
                        <div>
                          <span className="text-gray-400 block">Katılımcı</span>
                          <strong className="text-white flex items-center gap-1">
                            <Users size={12} /> {ch.members} Kişi
                          </strong>
                        </div>
                        <div>
                          <span className="text-gray-400 block">Kalan Süre</span>
                          <strong className="text-orange-400">{ch.daysLeft} gün</strong>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                          <Award size={12} className="text-lime-400" /> {ch.prize}
                        </span>
                        {!ch.joined && (
                          <button 
                            onClick={() => { triggerBeep(700, 0.2); showToast(`${ch.title} meydan okumasına katıldın!`); }}
                            className="bg-lime-400 text-black font-bold text-xs px-4 py-2 rounded-xl"
                          >
                            Hemen Katıl
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Leaderboard panel */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-6`}>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Trophy size={20} className="text-lime-400" /> Haftalık Liderlik Tablosu
                </h3>

                <div className="space-y-3">
                  {[
                    { rank: 1, name: "Ahmet Yılmaz", score: "34,250 Puan", active: true },
                    { rank: 2, name: "Merve Çelik", score: "31,800 Puan", active: false },
                    { rank: 3, name: "Can Demir (Sen)", score: "29,400 Puan", active: true, self: true },
                    { rank: 4, name: "Elif Korkmaz", score: "27,550 Puan", active: false },
                    { rank: 5, name: "Serkan Taş", score: "25,100 Puan", active: true }
                  ].map(user => (
                    <div 
                      key={user.rank} 
                      className={`p-3.5 rounded-2xl flex justify-between items-center ${
                        user.self ? 'bg-lime-400/10 border border-lime-400/20' : 'bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-sm font-extrabold w-5 ${
                          user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-gray-300' : 'text-gray-400'
                        }`}>
                          #{user.rank}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-white block">{user.name}</span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${user.active ? 'bg-emerald-500' : 'bg-gray-500'}`} />
                            {user.active ? 'Aktif' : 'Pasif'}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold font-mono text-lime-400">{user.score}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {}
        {activeTab === 'settings' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Profil & Eko Hedef Ayarları</h2>
              <p className="text-sm text-gray-400">Ölçülerini güncel tutarak yapay zeka ve antrenör formüllerinin en doğru sonucu vermesini sağla.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Target Updates form */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-4 lg:col-span-2`}>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Target size={18} className="text-lime-400" /> Günlük Hedefleri Düzenle
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-bold block">Kalori Hedefi (kcal)</label>
                    <input 
                      type="number" 
                      value={targetCalories}
                      onChange={e => setTargetCalories(parseInt(e.target.value) || 0)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-bold block">Su Hedefi (ml)</label>
                    <input 
                      type="number" 
                      value={targetWater}
                      onChange={e => setTargetWater(parseInt(e.target.value) || 0)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 font-bold block">Adım Hedefi</label>
                    <input 
                      type="number" 
                      value={targetSteps}
                      onChange={e => setTargetSteps(parseInt(e.target.value) || 0)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4">
                  <h3 className="text-lg font-bold text-white">Biometrik Ölçümler</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Güncel Kilo (kg)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={userWeight}
                        onChange={e => setUserWeight(parseFloat(e.target.value) || 0)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Boy (cm)</label>
                      <input 
                        type="number" 
                        value={profileHeight}
                        onChange={e => setProfileHeight(parseInt(e.target.value) || 0)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-400 font-bold block">Yaş</label>
                      <input 
                        type="number" 
                        value={profileAge}
                        onChange={e => setProfileAge(parseInt(e.target.value) || 0)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => { triggerBeep(900, 0.25); showToast("Ayarlar başarıyla güncellendi! 💾"); }}
                  className="bg-lime-400 text-black hover:bg-lime-300 font-black px-6 py-3 rounded-xl text-sm transition-all shadow-lg hover:shadow-lime-400/20"
                >
                  Değişiklikleri Kaydet
                </button>
              </div>

              {/* Security & Cloud info block */}
              <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-[#0E1525] border-white/5' : 'bg-white border-gray-100'} shadow-xl space-y-6`}>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Shield size={18} className="text-lime-400" /> Apex Altyapı Bilgisi
                </h3>

                <div className="space-y-4 text-xs text-gray-400">
                  <div className="p-3.5 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                    <span className="text-white font-bold block">Yapay Zeka Motoru</span>
                    <p>Sorularınız Gemini API kullanılarak profesyonel spor diyetisyenliği formasyonunda analiz edilip anlık olarak cevaplandırılır.</p>
                  </div>
                  <div className="p-3.5 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                    <span className="text-white font-bold block">Kişisel Verilerin Korunması</span>
                    <p>Vücut ölçüleriniz, ağırlık ve biometrik takipleriniz uçtan uca şifrelenerek yerel cihaz hafızanızda en yüksek güvenlik standardıyla saklanır.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className={`py-6 border-t mt-12 text-center text-xs ${theme === 'dark' ? 'bg-[#090D16] border-white/5 text-gray-500' : 'bg-white border-gray-200 text-gray-600'} transition-all`}>
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© 2026 ApexFit Ecosystem. Tüm hakları saklıdır. Sağlığınız ve formunuz için tasarlandı.</p>
          <div className="flex justify-center gap-4 text-lime-400 font-medium">
            <a href="#rules" className="hover:underline">Kullanım Koşulları</a>
            <span>•</span>
            <a href="#privacy" className="hover:underline">Gizlilik Politikası</a>
            <span>•</span>
            <a href="#api" className="hover:underline">API Durumu</a>
          </div>
        </div>
      </footer>

    </div>
  );
}