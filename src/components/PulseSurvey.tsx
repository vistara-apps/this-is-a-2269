import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { Heart, Users, BarChart3, Send, ArrowLeft } from 'lucide-react';

const surveyQuestions = [
  {
    id: 1,
    question: "How are you feeling overall this week?",
    type: "emoji",
    options: [
      { emoji: "😊", label: "Great", value: 5 },
      { emoji: "🙂", label: "Good", value: 4 },
      { emoji: "😐", label: "Okay", value: 3 },
      { emoji: "😔", label: "Not great", value: 2 },
      { emoji: "😰", label: "Struggling", value: 1 }
    ]
  },
  {
    id: 2,
    question: "How supported do you feel by your team?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Not at all", "Very supported"]
  },
  {
    id: 3,
    question: "Are you experiencing any blockers that are causing stress?",
    type: "text",
    placeholder: "Optional: Describe any work-related stress factors..."
  }
];

export function PulseSurvey() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<number, any>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleResponse = (questionId: number, value: any) => {
    setResponses(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < surveyQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Here you would typically send the responses to your backend
    console.log('Survey responses:', responses);
  };

  const isCurrentQuestionAnswered = () => {
    return responses[surveyQuestions[currentQuestion].id] !== undefined;
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-text">Mental Health Pulse</h1>
          <p className="text-textMuted mt-2">Weekly anonymous wellness check-in</p>
        </div>

        <DashboardCard>
          <div className="text-center space-y-6 py-8">
            <div className="w-16 h-16 rounded-full bg-mental bg-opacity-20 flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8 text-mental" />
            </div>
            
            <div>
              <h2 className="text-2xl font-semibold text-text mb-2">Thank you for sharing!</h2>
              <p className="text-textMuted">Your response has been recorded anonymously.</p>
            </div>

            <div className="bg-mental bg-opacity-10 border border-mental border-opacity-30 rounded-lg p-4 max-w-md mx-auto">
              <h3 className="font-medium text-text mb-2">Recommended for you:</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-mental"></div>
                  <span className="text-textMuted">Try a 10-minute meditation session</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-mental"></div>
                  <span className="text-textMuted">Book time with a wellness coach</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-mental"></div>
                  <span className="text-textMuted">Join this week's team bonding activity</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                setCurrentQuestion(0);
                setResponses({});
              }}
              className="px-6 py-2 bg-mental text-white rounded-lg hover:bg-opacity-90 transition-all duration-200"
            >
              Take Another Survey
            </button>
          </div>
        </DashboardCard>
      </div>
    );
  }

  const question = surveyQuestions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-text">Mental Health Pulse</h1>
        <p className="text-textMuted mt-2">Weekly anonymous wellness check-in</p>
      </div>

      <DashboardCard>
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-textMuted">Question {currentQuestion + 1} of {surveyQuestions.length}</span>
              <span className="text-textMuted">{Math.round(((currentQuestion + 1) / surveyQuestions.length) * 100)}% complete</span>
            </div>
            <div className="w-full h-2 bg-surfaceElevated rounded-full overflow-hidden">
              <div 
                className="h-full bg-mental rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / surveyQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="space-y-4">
            <h2 className="text-xl font-medium text-text">{question.question}</h2>

            {/* Answer Options */}
            {question.type === 'emoji' && (
              <div className="grid grid-cols-5 gap-3">
                {question.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleResponse(question.id, option.value)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                      responses[question.id] === option.value
                        ? 'border-mental bg-mental bg-opacity-20'
                        : 'border-border hover:border-mental hover:bg-mental hover:bg-opacity-10'
                    }`}
                  >
                    <div className="text-2xl mb-1">{option.emoji}</div>
                    <div className="text-xs text-textMuted">{option.label}</div>
                  </button>
                ))}
              </div>
            )}

            {question.type === 'scale' && (
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-textMuted">
                  <span>{question.labels?.[0]}</span>
                  <span>{question.labels?.[1]}</span>
                </div>
                <div className="flex justify-between">
                  {Array.from({ length: question.max! }, (_, i) => i + 1).map((value) => (
                    <button
                      key={value}
                      onClick={() => handleResponse(question.id, value)}
                      className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                        responses[question.id] === value
                          ? 'border-mental bg-mental text-white'
                          : 'border-border hover:border-mental text-textMuted hover:text-mental'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {question.type === 'text' && (
              <textarea
                value={responses[question.id] || ''}
                onChange={(e) => handleResponse(question.id, e.target.value)}
                placeholder={question.placeholder}
                rows={4}
                className="w-full p-3 bg-surfaceElevated border border-border rounded-lg text-text placeholder-textMuted focus:border-mental focus:outline-none transition-colors duration-200"
              />
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between pt-4 border-t border-border">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center space-x-2 px-4 py-2 bg-surfaceElevated text-text rounded-lg hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentQuestion === surveyQuestions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="flex items-center space-x-2 px-4 py-2 bg-mental text-white rounded-lg hover:bg-opacity-90 transition-all duration-200"
              >
                <Send className="w-4 h-4" />
                <span>Submit Survey</span>
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!isCurrentQuestionAnswered()}
                className="px-4 py-2 bg-mental text-white rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </DashboardCard>

      {/* Team Stats */}
      <DashboardCard>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="flex items-center justify-center space-x-1 text-textMuted mb-1">
              <Users className="w-4 h-4" />
              <span className="text-sm">Response Rate</span>
            </div>
            <p className="text-2xl font-semibold text-text">85%</p>
          </div>
          <div>
            <div className="flex items-center justify-center space-x-1 text-textMuted mb-1">
              <Heart className="w-4 h-4" />
              <span className="text-sm">Avg Sentiment</span>
            </div>
            <p className="text-2xl font-semibold text-mental">4.2/5</p>
          </div>
          <div>
            <div className="flex items-center justify-center space-x-1 text-textMuted mb-1">
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm">Trend</span>
            </div>
            <p className="text-2xl font-semibold text-success">+8%</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}