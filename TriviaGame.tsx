/**
 * Componente principal del juego de trivia sobre sistemas del cuerpo humano
 * Maneja la lógica del juego, puntuación y navegación entre preguntas
 */

import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Brain, Heart, Bone, Wind, Activity, Zap } from 'lucide-react';
import { triviaData, BodySystem, Question } from '../data/triviaData';

interface GameState {
  currentSystem: BodySystem | 'mixed';
  currentQuestionIndex: number;
  score: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  showAnswer: boolean;
  gameStarted: boolean;
  gameEnded: boolean;
  currentQuestions: Question[];
}

const systemIcons = {
  skeletal: Bone,
  circulatory: Heart,
  respiratory: Wind,
  digestive: Activity,
  nervous: Brain,
  muscular: Zap,
};

const systemColors = {
  skeletal: 'from-gray-500 to-gray-700',
  circulatory: 'from-red-500 to-red-700',
  respiratory: 'from-blue-500 to-blue-700',
  digestive: 'from-green-500 to-green-700',
  nervous: 'from-purple-500 to-purple-700',
  muscular: 'from-orange-500 to-orange-700',
};

export default function TriviaGame() {
  const [gameState, setGameState] = useState<GameState>({
    currentSystem: 'mixed',
    currentQuestionIndex: 0,
    score: 0,
    totalQuestions: 10,
    selectedAnswer: null,
    showAnswer: false,
    gameStarted: false,
    gameEnded: false,
    currentQuestions: [],
  });

  /**
   * Genera preguntas aleatorias según el sistema seleccionado
   */
  const generateRandomQuestions = (system: BodySystem | 'mixed', count: number): Question[] => {
    let allQuestions: Question[] = [];
    
    if (system === 'mixed') {
      // Mezclar preguntas de todos los sistemas
      Object.keys(triviaData).forEach(sys => {
        allQuestions = [...allQuestions, ...triviaData[sys as BodySystem]];
      });
    } else {
      allQuestions = triviaData[system];
    }
    
    // Mezclar y seleccionar preguntas aleatorias
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  };

  /**
   * Inicia el juego con el sistema seleccionado
   */
  const startGame = (system: BodySystem | 'mixed') => {
    const questions = generateRandomQuestions(system, 10);
    setGameState({
      currentSystem: system,
      currentQuestionIndex: 0,
      score: 0,
      totalQuestions: 10,
      selectedAnswer: null,
      showAnswer: false,
      gameStarted: true,
      gameEnded: false,
      currentQuestions: questions,
    });
  };

  /**
   * Maneja la selección de respuesta
   */
  const handleAnswerSelect = (answer: string) => {
    setGameState(prev => ({
      ...prev,
      selectedAnswer: answer,
      showAnswer: true,
    }));

    // Actualizar puntuación si es correcto
    const currentQuestion = gameState.currentQuestions[gameState.currentQuestionIndex];
    if (answer === currentQuestion.correctAnswer) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 1,
      }));
    }
  };

  /**
   * Avanza a la siguiente pregunta
   */
  const nextQuestion = () => {
    const nextIndex = gameState.currentQuestionIndex + 1;
    
    if (nextIndex >= gameState.totalQuestions) {
      setGameState(prev => ({
        ...prev,
        gameEnded: true,
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        currentQuestionIndex: nextIndex,
        selectedAnswer: null,
        showAnswer: false,
      }));
    }
  };

  /**
   * Reinicia el juego
   */
  const resetGame = () => {
    setGameState({
      currentSystem: 'mixed',
      currentQuestionIndex: 0,
      score: 0,
      totalQuestions: 10,
      selectedAnswer: null,
      showAnswer: false,
      gameStarted: false,
      gameEnded: false,
      currentQuestions: [],
    });
  };

  if (!gameState.gameStarted) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Fondo pixeleado */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/545104dd-55eb-42e7-9f89-77eb2540f436.jpg" 
            alt="Pixel landscape background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 to-indigo-100/80"></div>
        </div>
        
        <div className="relative z-10 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-5xl font-bold text-gray-800 mb-4 drop-shadow-lg animate-pulse">
                🧬 Trivia del Cuerpo Humano
              </h1>
              <p className="text-xl text-gray-700 drop-shadow-md">
                Pon a prueba tus conocimientos sobre anatomía humana
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-1 bg-white/90 backdrop-blur-sm border-2 hover:border-purple-400 animate-bounce"
                onClick={() => startGame('mixed')}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-20 h-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 shadow-xl animate-spin-slow">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Modo Mixto
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-gray-700 font-medium">
                    Preguntas aleatorias de todos los sistemas
                  </p>
                </CardContent>
              </Card>

              {Object.keys(triviaData).map((system, index) => {
                const Icon = systemIcons[system as BodySystem];
                const systemKey = system as BodySystem;
                return (
                  <Card 
                    key={system}
                    className="cursor-pointer hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-rotate-1 bg-white/90 backdrop-blur-sm border-2 hover:border-blue-400"
                    style={{
                      animationDelay: `${index * 0.1}s`,
                      animation: 'fadeInUp 0.6s ease-out forwards'
                    }}
                    onClick={() => startGame(systemKey)}
                  >
                    <CardHeader className="text-center">
                      <div className={`mx-auto w-20 h-20 bg-gradient-to-r ${systemColors[systemKey]} rounded-full flex items-center justify-center mb-4 shadow-xl hover:animate-pulse`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <CardTitle className="capitalize text-xl font-bold">
                        Sistema {system === 'skeletal' ? 'Óseo' : 
                                 system === 'circulatory' ? 'Circulatorio' :
                                 system === 'respiratory' ? 'Respiratorio' :
                                 system === 'digestive' ? 'Digestivo' :
                                 system === 'nervous' ? 'Nervioso' : 'Muscular'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-center text-gray-700 font-medium">
                        {triviaData[systemKey].length} preguntas disponibles
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState.gameEnded) {
    const percentage = Math.round((gameState.score / gameState.totalQuestions) * 100);
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Fondo pixeleado */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/a84acd59-74ab-48e4-afd6-da32d48aeb6c.jpg" 
            alt="Pixel landscape background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-green-50/80 to-blue-100/80"></div>
        </div>
        
        <div className="relative z-10 p-4 flex items-center justify-center min-h-screen">
          <Card className="max-w-md w-full bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-green-300 animate-bounce">
            <CardHeader className="text-center">
              <div className="mx-auto w-24 h-24 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-xl animate-spin">
                <span className="text-3xl animate-pulse">🎉</span>
              </div>
              <CardTitle className="text-3xl bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                ¡Juego Terminado!
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="text-5xl font-bold text-gray-800 animate-pulse">
                {gameState.score}/{gameState.totalQuestions}
              </div>
              <div className="text-2xl text-gray-700 font-semibold">
                {percentage}% de aciertos
              </div>
              <div className="text-lg font-medium">
                {percentage >= 80 ? '¡Excelente conocimiento! 🌟' :
                 percentage >= 60 ? '¡Buen trabajo! 👍' :
                 percentage >= 40 ? 'Puedes mejorar 📚' : 'Sigue estudiando 💪'}
              </div>
              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => startGame(gameState.currentSystem)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-110 transition-all duration-300 shadow-lg"
                >
                  Jugar de Nuevo
                </Button>
                <Button 
                  variant="outline" 
                  onClick={resetGame}
                  className="border-2 border-gray-400 hover:border-gray-600 hover:bg-gray-50 transform hover:scale-110 transition-all duration-300 shadow-lg"
                >
                  Cambiar Sistema
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const currentQuestion = gameState.currentQuestions[gameState.currentQuestionIndex];
  const progress = ((gameState.currentQuestionIndex + 1) / gameState.totalQuestions) * 100;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Fondo pixeleado */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/9f3dc6f1-f87d-42e3-8b48-3cb5be222462.jpg" 
          alt="Pixel landscape background"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/90 to-purple-100/90"></div>
      </div>
      
      <div className="relative z-10 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header con progreso */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold text-gray-800 drop-shadow-lg">
                Pregunta {gameState.currentQuestionIndex + 1} de {gameState.totalQuestions}
              </h2>
              <div className="text-xl font-semibold text-gray-700 bg-white/70 px-4 py-2 rounded-full shadow-lg">
                Puntuación: {gameState.score}/{gameState.currentQuestionIndex + (gameState.showAnswer ? 1 : 0)}
              </div>
            </div>
            <Progress value={progress} className="h-4 shadow-lg" />
          </div>

          {/* Pregunta actual */}
          <Card className="mb-6 bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-blue-200 relative">
            {/* Créditos del autor */}
            <div className="absolute top-2 right-4 text-xs text-gray-500 italic">
              hecho por santos cruz leonardo
            </div>
            
            <CardHeader>
              <CardTitle className="text-2xl mb-6 text-gray-800 font-bold">
                {currentQuestion.question}
              </CardTitle>
              <div className="w-full h-72 rounded-xl overflow-hidden shadow-xl border-4 border-gray-200">
                <img 
                  src={currentQuestion.image} 
                  alt={currentQuestion.question}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => {
                  let buttonClass = "w-full text-left justify-start h-auto p-6 text-lg font-medium transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl ";
                  let variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | undefined = "outline";

                  if (gameState.showAnswer) {
                    if (option === currentQuestion.correctAnswer) {
                      variant = "default";
                      buttonClass += "bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white border-green-500 animate-pulse ";
                    } else if (option === gameState.selectedAnswer && option !== currentQuestion.correctAnswer) {
                      variant = "destructive";
                      buttonClass += "animate-shake ";
                    }
                  } else {
                    buttonClass += "hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 border-2 hover:border-blue-400 ";
                  }

                  return (
                    <Button
                      key={index}
                      variant={variant}
                      className={buttonClass}
                      onClick={() => !gameState.showAnswer && handleAnswerSelect(option)}
                      disabled={gameState.showAnswer}
                    >
                      <span className="font-bold mr-3 text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      {option}
                    </Button>
                  );
                })}
              </div>

              {gameState.showAnswer && (
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 shadow-lg animate-fadeIn">
                  <h4 className="font-bold text-blue-800 mb-3 text-lg">💡 Explicación:</h4>
                  <p className="text-blue-700 mb-6 text-lg leading-relaxed">{currentQuestion.explanation}</p>
                  <Button 
                    onClick={nextQuestion}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-4 text-lg transform hover:scale-105 transition-all duration-300 shadow-xl"
                  >
                    {gameState.currentQuestionIndex + 1 === gameState.totalQuestions ? '🎯 Ver Resultados' : '➡️ Siguiente Pregunta'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
      `}</style>
    </div>
  );
}