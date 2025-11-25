import { defineStore } from "pinia";
import { computed, ref } from "vue";

export type QuizType = "history" | "food" | "traditions" | "arts";
export type QuizDifficulty = "easy" | "medium" | "hard";

interface QuizQuestion {
  id: number;
  type: QuizType;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: QuizDifficulty;
  region: string;
}

// Store temporaire avec des données en dur
export const useQuizStore = defineStore("quiz", () => {
  // État
  const currentQuiz = ref<QuizQuestion[]>([]);
  const currentQuestionIndex = ref(0);
  const userAnswers = ref<number[]>([]);
  const quizCompleted = ref(false);
  const showExplanation = ref(false);
  const lastAnswerCorrect = ref<boolean | null>(null);

  // Données temporaires
  const sampleQuestions: QuizQuestion[] = [
    {
      id: 1,
      type: "food",
      question: "四川火锅最著名的特点是什么？",
      options: ["麻辣", "清淡", "酸甜", "咸鲜"],
      correctAnswer: 0,
      explanation: "四川火锅以其独特的麻辣味道闻名于世，这来自于花椒和辣椒的完美搭配。",
      difficulty: "easy",
      region: "四川",
    },
    {
      id: 2,
      type: "traditions",
      question: "中秋节人们通常会吃什么食物？",
      options: ["月饼", "粽子", "汤圆", "饺子"],
      correctAnswer: 0,
      explanation: "中秋节食用月饼是中国传统习俗，象征着团圆和美满。",
      difficulty: "easy",
      region: "全国",
    },
    {
      id: 3,
      type: "arts",
      question: "京剧中的哪种角色代表年轻女性？",
      options: ["花旦", "老生", "净角", "丑角"],
      correctAnswer: 0,
      explanation: "花旦在京剧中专门扮演年轻女性角色，是京剧中重要的角色类型之一。",
      difficulty: "medium",
      region: "北京",
    },
  ];

  // Getters
  const currentQuestion = computed(() => currentQuiz.value[currentQuestionIndex.value]);

  const progress = computed(() => {
    return (currentQuestionIndex.value / currentQuiz.value.length) * 100;
  });

  const score = computed(() => {
    if (!quizCompleted.value) return 0;
    return userAnswers.value.reduce((acc, answer, index) => {
      return acc + (answer === currentQuiz.value[index].correctAnswer ? 1 : 0);
    }, 0);
  });

  // Actions
  function startQuiz(type: QuizType) {
    currentQuiz.value = sampleQuestions.filter((q) => q.type === type);
    currentQuestionIndex.value = 0;
    userAnswers.value = [];
    quizCompleted.value = false;
    showExplanation.value = false;
    lastAnswerCorrect.value = null;
  }

  function submitAnswer(answerIndex: number) {
    userAnswers.value[currentQuestionIndex.value] = answerIndex;
    lastAnswerCorrect.value = answerIndex === currentQuestion.value.correctAnswer;
    showExplanation.value = true;

    // Attendre 2 secondes avant de passer à la question suivante
    setTimeout(() => {
      if (currentQuestionIndex.value < currentQuiz.value.length - 1) {
        currentQuestionIndex.value++;
        showExplanation.value = false;
        lastAnswerCorrect.value = null;
      } else {
        quizCompleted.value = true;
      }
    }, 2000);
  }

  function resetQuiz() {
    currentQuiz.value = [];
    currentQuestionIndex.value = 0;
    userAnswers.value = [];
    quizCompleted.value = false;
    showExplanation.value = false;
    lastAnswerCorrect.value = null;
  }

  return {
    currentQuestion,
    currentQuestionIndex,
    userAnswers,
    quizCompleted,
    showExplanation,
    lastAnswerCorrect,
    progress,
    score,
    startQuiz,
    submitAnswer,
    resetQuiz,
  };
});
