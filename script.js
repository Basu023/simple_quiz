document.addEventListener('DOMContentLoaded',()=>{
    const startBtn = document.getElementById('start-btn')
    const restartBtn = document.getElementById('restart-btn')
    const nextBtn = document.getElementById('next-btn')
    const questionContainer = document.getElementById('question-container')
    const questionText = document.getElementById('question-text')
    const choicesList = document.getElementById('choices-list')
    const resultContainer = document.getElementById('result-container')
    const totalScore = document.getElementById('score')


    const questions =[
        {
            Question: "How many total materials needed to ascend to one character in Genshin Impact?",
            Choices:["42","46","52","36"],
            Answer:"46",
        }, 
        {
            Question: "Which of these characters is known as the “Consultant” of Wangsheng Funeral Parlor?",
            Choices:["Xiao", "Zhongli", "Hu Tao", "Baizhu"],
            Answer:"Zhongli",
        }, 
        {
            Question: "Which Harbinger was the first Fatui Harbinger to appear on-screen in the Archon Quests?",
            Choices:["Dottore", "Scaramouche", "Childe", "Signora"],
            Answer:"Signora",
        }]

    let currentQuestionIndex = 0;
    let score = 0;

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () =>{
        currentQuestionIndex ++;
        if(currentQuestionIndex < questions.length){
            showQuestion()
        }else{
            showresult()
        }
    })
    restartBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        resultContainer.classList.add('hidden');
        startQuiz()
    })

    function startQuiz(){
        startBtn.classList.add('hidden');
        resultContainer.classList.add('hidden');
        questionContainer.classList.remove('hidden');
        showQuestion()
    }

    function showQuestion(){
        nextBtn.classList.add('hidden');
        questionText.textContent = questions[currentQuestionIndex].Question;
        choicesList.innerHTML =""
        questions[currentQuestionIndex].Choices.forEach(Choice =>{
            const li = document.createElement('li');
            li.textContent = Choice;
            li.addEventListener('click', () => selectAnswer(Choice));
            choicesList.appendChild(li)
        })
    }

    function selectAnswer(Choice){
        const correctAnswer = questions[currentQuestionIndex].Answer
        if (Choice === correctAnswer) {
            score++;
        }
        nextBtn.classList.remove('hidden');
    }
    function showresult(){
        questionContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        totalScore.textContent = `${score} out of ${questions.length}`
    }
});