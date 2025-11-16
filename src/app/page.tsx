"use client";

import { useState, useEffect } from "react";
import { 
  Dumbbell, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Trophy,
  Calendar,
  Target,
  Flame,
  Clock,
  Bell,
  ChevronRight,
  Youtube
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

// Tipos
interface Exercise {
  id: string;
  name: string;
  reps: string;
  duration: number;
  videoId: string;
  calories: number;
}

interface WorkoutProgram {
  id: string;
  name: string;
  icon: string;
  color: string;
  exercises: Exercise[];
  totalTime: number;
  difficulty: string;
}

interface UserProgress {
  completedWorkouts: string[];
  totalWorkouts: number;
  totalCalories: number;
  currentStreak: number;
  lastWorkoutDate: string;
}

// Dados dos programas de treino
const workoutPrograms: WorkoutProgram[] = [
  {
    id: "chest",
    name: "Peito",
    icon: "💪",
    color: "from-red-500 to-orange-500",
    difficulty: "Intermediário",
    totalTime: 20,
    exercises: [
      { id: "1", name: "Flexão de Braço", reps: "3x15", duration: 180, videoId: "IODxDxX7oi4", calories: 45 },
      { id: "2", name: "Flexão Diamante", reps: "3x10", duration: 150, videoId: "J0DnG1_S92I", calories: 40 },
      { id: "3", name: "Flexão Inclinada", reps: "3x12", duration: 160, videoId: "cfns5VzVVvk", calories: 38 },
      { id: "4", name: "Flexão Declinada", reps: "3x10", duration: 150, videoId: "SKPab2YC8BE", calories: 42 }
    ]
  },
  {
    id: "abs",
    name: "Abdômen",
    icon: "🔥",
    color: "from-yellow-500 to-red-500",
    difficulty: "Iniciante",
    totalTime: 15,
    exercises: [
      { id: "5", name: "Abdominal Tradicional", reps: "3x20", duration: 120, videoId: "1fbU_MkV7NE", calories: 35 },
      { id: "6", name: "Prancha", reps: "3x45s", duration: 135, videoId: "pSHjTRCQxIw", calories: 40 },
      { id: "7", name: "Bicicleta", reps: "3x20", duration: 120, videoId: "9FGilxCbdz8", calories: 38 },
      { id: "8", name: "Elevação de Pernas", reps: "3x15", duration: 135, videoId: "JB2oyawG9KI", calories: 36 }
    ]
  },
  {
    id: "back",
    name: "Costas",
    icon: "🦾",
    color: "from-blue-500 to-cyan-500",
    difficulty: "Intermediário",
    totalTime: 18,
    exercises: [
      { id: "9", name: "Superman", reps: "3x15", duration: 150, videoId: "z6PJMT2y8GQ", calories: 35 },
      { id: "10", name: "Remada Invertida", reps: "3x12", duration: 160, videoId: "hXTc1mDnZCw", calories: 42 },
      { id: "11", name: "Prancha Lateral", reps: "3x30s", duration: 90, videoId: "K2VljzCC16g", calories: 30 },
      { id: "12", name: "Hiperextensão", reps: "3x15", duration: 150, videoId: "ph3pddpKzzw", calories: 38 }
    ]
  },
  {
    id: "shoulders",
    name: "Ombros",
    icon: "💥",
    color: "from-purple-500 to-pink-500",
    difficulty: "Intermediário",
    totalTime: 16,
    exercises: [
      { id: "13", name: "Flexão Pike", reps: "3x12", duration: 150, videoId: "wgNEPErkz1U", calories: 40 },
      { id: "14", name: "Elevação Lateral", reps: "3x15", duration: 135, videoId: "3VcKaXpzqRo", calories: 35 },
      { id: "15", name: "Círculos de Braço", reps: "3x20", duration: 120, videoId: "bUBKHZzYcXI", calories: 30 },
      { id: "16", name: "Prancha com Toque", reps: "3x12", duration: 135, videoId: "L4oFJRDAU4Q", calories: 38 }
    ]
  },
  {
    id: "triceps",
    name: "Tríceps",
    icon: "💪",
    color: "from-green-500 to-emerald-500",
    difficulty: "Iniciante",
    totalTime: 14,
    exercises: [
      { id: "17", name: "Mergulho no Banco", reps: "3x15", duration: 150, videoId: "0326dy_-CzM", calories: 42 },
      { id: "18", name: "Flexão Fechada", reps: "3x12", duration: 140, videoId: "R_WT_kLzUKw", calories: 38 },
      { id: "19", name: "Tríceps no Chão", reps: "3x15", duration: 135, videoId: "JehPfB0q7xA", calories: 35 },
      { id: "20", name: "Kickback", reps: "3x12", duration: 120, videoId: "6SS6K3lAwZ8", calories: 32 }
    ]
  },
  {
    id: "biceps",
    name: "Bíceps",
    icon: "💪",
    color: "from-indigo-500 to-blue-500",
    difficulty: "Iniciante",
    totalTime: 12,
    exercises: [
      { id: "21", name: "Rosca Isométrica", reps: "3x30s", duration: 90, videoId: "ykJmrZ5v0Oo", calories: 28 },
      { id: "22", name: "Chin-up Negativo", reps: "3x8", duration: 120, videoId: "fLsKkHkSLBE", calories: 40 },
      { id: "23", name: "Rosca com Toalha", reps: "3x15", duration: 135, videoId: "eU2qJrasxm0", calories: 35 },
      { id: "24", name: "Flexão Inversa", reps: "3x10", duration: 120, videoId: "TwoPFHLIwqY", calories: 32 }
    ]
  },
  {
    id: "legs",
    name: "Pernas",
    icon: "🦵",
    color: "from-orange-500 to-red-500",
    difficulty: "Intermediário",
    totalTime: 22,
    exercises: [
      { id: "25", name: "Agachamento", reps: "3x20", duration: 180, videoId: "aclHkVaku9U", calories: 50 },
      { id: "26", name: "Afundo", reps: "3x15", duration: 165, videoId: "QOVaHwm-Q6U", calories: 45 },
      { id: "27", name: "Agachamento Búlgaro", reps: "3x12", duration: 150, videoId: "2C-uNgKwPLE", calories: 42 },
      { id: "28", name: "Panturrilha", reps: "3x25", duration: 135, videoId: "gwLzBJYoWlI", calories: 35 }
    ]
  }
];

export default function FitnessApp() {
  const [selectedProgram, setSelectedProgram] = useState<WorkoutProgram | null>(null);
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    completedWorkouts: [],
    totalWorkouts: 0,
    totalCalories: 0,
    currentStreak: 0,
    lastWorkoutDate: ""
  });
  const [showVideoDialog, setShowVideoDialog] = useState(false);
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Carregar progresso do localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem("fitnessProgress");
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
    
    const savedReminders = localStorage.getItem("remindersEnabled");
    if (savedReminders) {
      setRemindersEnabled(JSON.parse(savedReminders));
    }
  }, []);

  // Salvar progresso no localStorage
  useEffect(() => {
    localStorage.setItem("fitnessProgress", JSON.stringify(userProgress));
  }, [userProgress]);

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeRemaining]);

  // Solicitar permissão para notificações
  useEffect(() => {
    if (remindersEnabled && "Notification" in window) {
      Notification.requestPermission();
    }
    localStorage.setItem("remindersEnabled", JSON.stringify(remindersEnabled));
  }, [remindersEnabled]);

  const startExercise = (exercise: Exercise) => {
    setCurrentExercise(exercise);
    setTimeRemaining(exercise.duration);
    setIsTimerRunning(true);
    setShowVideoDialog(true);
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    if (currentExercise) {
      setTimeRemaining(currentExercise.duration);
      setIsTimerRunning(false);
    }
  };

  const completeExercise = () => {
    if (currentExercise && !completedExercises.includes(currentExercise.id)) {
      const newCompleted = [...completedExercises, currentExercise.id];
      setCompletedExercises(newCompleted);
      
      // Atualizar progresso
      const newProgress = {
        ...userProgress,
        totalCalories: userProgress.totalCalories + currentExercise.calories
      };
      
      // Verificar se completou o treino
      if (selectedProgram && newCompleted.length === selectedProgram.exercises.length) {
        const today = new Date().toDateString();
        const lastDate = new Date(userProgress.lastWorkoutDate).toDateString();
        const isNewDay = today !== lastDate;
        
        newProgress.completedWorkouts = [...userProgress.completedWorkouts, selectedProgram.id];
        newProgress.totalWorkouts = userProgress.totalWorkouts + 1;
        newProgress.currentStreak = isNewDay ? userProgress.currentStreak + 1 : userProgress.currentStreak;
        newProgress.lastWorkoutDate = new Date().toISOString();
        
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
        
        // Notificação de conclusão
        if (remindersEnabled && "Notification" in window && Notification.permission === "granted") {
          new Notification("🎉 Treino Concluído!", {
            body: `Parabéns! Você completou o treino de ${selectedProgram.name}!`,
            icon: "/icon.svg"
          });
        }
      }
      
      setUserProgress(newProgress);
    }
    setShowVideoDialog(false);
    setIsTimerRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const calculateProgress = () => {
    if (!selectedProgram) return 0;
    return (completedExercises.length / selectedProgram.exercises.length) * 100;
  };

  const getDaysUntilGoal = () => {
    return Math.max(0, 15 - userProgress.totalWorkouts);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6 shadow-2xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <Dumbbell className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">FitHome Pro</h1>
                <p className="text-orange-100 text-sm">Resultados em 15 dias</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => setRemindersEnabled(!remindersEnabled)}
            >
              <Bell className={`w-6 h-6 ${remindersEnabled ? "fill-current" : ""}`} />
            </Button>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-white">
                  <Trophy className="w-5 h-5 text-yellow-300" />
                  <div>
                    <p className="text-2xl font-bold">{userProgress.totalWorkouts}</p>
                    <p className="text-xs text-orange-100">Treinos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-white">
                  <Flame className="w-5 h-5 text-orange-300" />
                  <div>
                    <p className="text-2xl font-bold">{userProgress.totalCalories}</p>
                    <p className="text-xs text-orange-100">Calorias</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-white">
                  <Target className="w-5 h-5 text-green-300" />
                  <div>
                    <p className="text-2xl font-bold">{getDaysUntilGoal()}</p>
                    <p className="text-xs text-orange-100">Dias restantes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-white">
                  <Calendar className="w-5 h-5 text-blue-300" />
                  <div>
                    <p className="text-2xl font-bold">{userProgress.currentStreak}</p>
                    <p className="text-xs text-orange-100">Sequência</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6 pb-20">
        {!selectedProgram ? (
          <>
            {/* Motivational Banner */}
            <Card className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 border-0 text-white overflow-hidden">
              <CardContent className="p-6 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold mb-2">🔥 Transforme seu corpo em 15 dias!</h2>
                  <p className="text-purple-100 mb-4">
                    Treinos intensos e eficazes para ganho de massa e emagrecimento rápido
                  </p>
                  <Progress value={(userProgress.totalWorkouts / 15) * 100} className="h-3 bg-white/20" />
                  <p className="text-sm mt-2 text-purple-100">
                    {userProgress.totalWorkouts} de 15 treinos completados
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Workout Programs Grid */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Dumbbell className="w-6 h-6 text-orange-500" />
                Escolha seu Treino
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {workoutPrograms.map((program) => (
                  <Card
                    key={program.id}
                    className="group cursor-pointer hover:scale-105 transition-all duration-300 bg-slate-800/50 border-slate-700 hover:border-orange-500 backdrop-blur-sm overflow-hidden"
                    onClick={() => {
                      setSelectedProgram(program);
                      setCompletedExercises([]);
                    }}
                  >
                    <div className={`h-2 bg-gradient-to-r ${program.color}`} />
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-4xl">{program.icon}</span>
                        <Badge variant="secondary" className="bg-slate-700 text-white">
                          {program.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-white text-xl">{program.name}</CardTitle>
                      <CardDescription className="text-slate-400">
                        {program.exercises.length} exercícios • {program.totalTime} min
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-slate-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{program.totalTime} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Flame className="w-4 h-4 text-orange-500" />
                          <span>
                            {program.exercises.reduce((acc, ex) => acc + ex.calories, 0)} cal
                          </span>
                        </div>
                      </div>
                      <Button
                        className={`w-full mt-4 bg-gradient-to-r ${program.color} hover:opacity-90 text-white border-0`}
                      >
                        Iniciar Treino
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Workout Detail View */}
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setSelectedProgram(null)}
                className="text-white hover:bg-slate-800 mb-4"
              >
                ← Voltar
              </Button>
              
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <div className={`h-3 bg-gradient-to-r ${selectedProgram.color}`} />
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-5xl">{selectedProgram.icon}</span>
                      <div>
                        <CardTitle className="text-white text-2xl">{selectedProgram.name}</CardTitle>
                        <CardDescription className="text-slate-400">
                          {selectedProgram.exercises.length} exercícios • {selectedProgram.totalTime} min
                        </CardDescription>
                      </div>
                    </div>
                    <Badge className={`bg-gradient-to-r ${selectedProgram.color} text-white border-0`}>
                      {selectedProgram.difficulty}
                    </Badge>
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
                      <span>Progresso do Treino</span>
                      <span>{completedExercises.length}/{selectedProgram.exercises.length}</span>
                    </div>
                    <Progress value={calculateProgress()} className="h-3" />
                  </div>
                </CardHeader>
              </Card>
            </div>

            {/* Exercise List */}
            <div className="space-y-3">
              {selectedProgram.exercises.map((exercise, index) => {
                const isCompleted = completedExercises.includes(exercise.id);
                const isCurrent = currentExercise?.id === exercise.id;
                
                return (
                  <Card
                    key={exercise.id}
                    className={`bg-slate-800/50 border-slate-700 backdrop-blur-sm transition-all duration-300 ${
                      isCurrent ? "ring-2 ring-orange-500 scale-105" : ""
                    } ${isCompleted ? "opacity-60" : ""}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                          isCompleted 
                            ? "bg-green-500 text-white" 
                            : `bg-gradient-to-r ${selectedProgram.color} text-white`
                        }`}>
                          {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : index + 1}
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-white font-semibold text-lg">{exercise.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
                            <span className="flex items-center gap-1">
                              <Target className="w-4 h-4" />
                              {exercise.reps}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {formatTime(exercise.duration)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Flame className="w-4 h-4 text-orange-500" />
                              {exercise.calories} cal
                            </span>
                          </div>
                        </div>
                        
                        <Button
                          onClick={() => startExercise(exercise)}
                          disabled={isCompleted}
                          className={`bg-gradient-to-r ${selectedProgram.color} hover:opacity-90 text-white border-0`}
                        >
                          {isCompleted ? "Concluído" : "Iniciar"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </>
        )}
      </main>

      {/* Video Dialog */}
      <Dialog open={showVideoDialog} onOpenChange={setShowVideoDialog}>
        <DialogContent className="max-w-4xl bg-slate-900 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl">{currentExercise?.name}</DialogTitle>
            <DialogDescription className="text-slate-400">
              {currentExercise?.reps} • {currentExercise?.calories} calorias
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Video Player */}
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${currentExercise?.videoId}?autoplay=1&mute=1`}
                title={currentExercise?.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            
            {/* Timer Controls */}
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-white mb-2">
                    {formatTime(timeRemaining)}
                  </div>
                  <Progress 
                    value={currentExercise ? ((currentExercise.duration - timeRemaining) / currentExercise.duration) * 100 : 0} 
                    className="h-2"
                  />
                </div>
                
                <div className="flex items-center justify-center gap-3">
                  <Button
                    onClick={toggleTimer}
                    size="lg"
                    className="bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-90 text-white"
                  >
                    {isTimerRunning ? (
                      <>
                        <Pause className="w-5 h-5 mr-2" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 mr-2" />
                        Iniciar
                      </>
                    )}
                  </Button>
                  
                  <Button
                    onClick={resetTimer}
                    size="lg"
                    variant="outline"
                    className="border-slate-600 text-white hover:bg-slate-700"
                  >
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Reiniciar
                  </Button>
                  
                  <Button
                    onClick={completeExercise}
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Concluir
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Celebration Modal */}
      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
          <Card className="bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white max-w-md mx-4 animate-bounce">
            <CardContent className="p-8 text-center">
              <Trophy className="w-20 h-20 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">🎉 Parabéns!</h2>
              <p className="text-xl">Você completou o treino!</p>
              <p className="text-lg mt-2">+{selectedProgram?.exercises.reduce((acc, ex) => acc + ex.calories, 0)} calorias queimadas</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
