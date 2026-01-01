class MultiplicationGame {
  constructor() {
    this.currentQuestion = 1;
    this.score = 0;
    this.totalQuestions = 20;
    this.currentAnswer = "";
    this.num1 = 0;
    this.num2 = 0;
    this.correctAnswer = 0;

    this.init();
  }

  init() {
    // DOM 요소
    this.questionEl = document.getElementById("question");
    this.answerInput = document.getElementById("answer");
    this.scoreEl = document.getElementById("score");
    this.currentEl = document.getElementById("current");
    this.feedbackEl = document.getElementById("feedback");
    this.gameOverEl = document.getElementById("gameOver");
    this.finalScoreEl = document.getElementById("finalScore");

    // 이벤트 리스너
    this.setupEventListeners();

    // 첫 문제 생성
    this.generateQuestion();
  }

  setupEventListeners() {
    // 숫자 패드 버튼들
    const numButtons = document.querySelectorAll(".num-btn");
    numButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const num = e.target.dataset.num;
        this.handleInput(num);
      });
    });

    // 리셋 버튼
    document.getElementById("resetBtn").addEventListener("click", () => {
      this.reset();
    });

    // 다시 하기 버튼
    document.getElementById("playAgain").addEventListener("click", () => {
      this.reset();
    });

    // 엔터 키 지원 (데스크톱용)
    document.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && this.currentAnswer !== "") {
        this.checkAnswer();
      }
    });
  }

  generateQuestion() {
    // 2부터 9까지 랜덤
    this.num1 = Math.floor(Math.random() * 8) + 2;
    this.num2 = Math.floor(Math.random() * 9) + 1;
    this.correctAnswer = this.num1 * this.num2;

    this.questionEl.textContent = `${this.num1} × ${this.num2} = ?`;
    this.currentAnswer = "";
    this.answerInput.value = "";
    this.feedbackEl.textContent = "";
    this.feedbackEl.className = "feedback";
  }

  handleInput(input) {
    if (input === "clear") {
      this.currentAnswer = "";
      this.answerInput.value = "";
    } else if (input === "submit") {
      if (this.currentAnswer !== "") {
        this.checkAnswer();
      }
    } else {
      // 숫자 입력 (최대 2자리)
      if (this.currentAnswer.length < 2) {
        this.currentAnswer += input;
        this.answerInput.value = this.currentAnswer;
      }
    }
  }

  checkAnswer() {
    const userAnswer = parseInt(this.currentAnswer);

    if (userAnswer === this.correctAnswer) {
      // 정답!
      this.score += 2;
      this.scoreEl.textContent = this.score;
      this.showFeedback("🎉 맞았어요!", "correct");
      this.playSound("correct");
    } else {
      // 오답
      this.showFeedback(`😢 틀렸어요! 정답은 ${this.correctAnswer}`, "wrong");
      this.playSound("wrong");
    }

    // 다음 문제로
    setTimeout(() => {
      this.currentQuestion++;

      if (this.currentQuestion > this.totalQuestions) {
        // 게임 종료
        this.endGame();
      } else {
        // 다음 문제
        this.currentEl.textContent = this.currentQuestion;
        this.generateQuestion();
      }
    }, 2000);
  }

  showFeedback(message, type) {
    this.feedbackEl.textContent = message;
    this.feedbackEl.className = `feedback ${type}`;
  }

  playSound(type) {
    // 간단한 사운드 효과 (선택사항)
    // 실제로 소리를 재생하려면 오디오 파일이 필요합니다
    // 여기서는 시각적 효과로 대체
    if (type === "correct") {
      document.body.style.background =
        "linear-gradient(135deg, #55efc4 0%, #00b894 50%, #00cec9 100%)";
      setTimeout(() => {
        document.body.style.background =
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)";
      }, 500);
    } else {
      document.body.style.background =
        "linear-gradient(135deg, #ff7675 0%, #d63031 50%, #fab1a0 100%)";
      setTimeout(() => {
        document.body.style.background =
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)";
      }, 500);
    }
  }

  endGame() {
    this.finalScoreEl.textContent = this.score;
    this.gameOverEl.classList.add("show");

    // 축하 애니메이션
    this.celebrate();
  }

  celebrate() {
    // 간단한 축하 효과
    const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#f9ca24", "#6c5ce7"];
    let index = 0;
    const interval = setInterval(() => {
      document.body.style.background = colors[index % colors.length];
      index++;
      if (index > 10) {
        clearInterval(interval);
        document.body.style.background =
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)";
      }
    }, 200);
  }

  reset() {
    this.currentQuestion = 1;
    this.score = 0;
    this.currentAnswer = "";

    this.scoreEl.textContent = "0";
    this.currentEl.textContent = "1";
    this.gameOverEl.classList.remove("show");

    this.generateQuestion();
  }
}

// 게임 시작
document.addEventListener("DOMContentLoaded", () => {
  new MultiplicationGame();
});
