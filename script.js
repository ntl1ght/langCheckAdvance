$(document).ready(function() {
    const dictionaries = {
        beginner: [
            { en: "cat", ua: "кіт" }, { en: "dog", ua: "собака" }, { en: "tree", ua: "дерево" },
            { en: "book", ua: "книга" }, { en: "pen", ua: "ручка" }, { en: "car", ua: "автомобіль" },
            { en: "house", ua: "будинок" }, { en: "water", ua: "вода" }, { en: "fire", ua: "вогонь" },
            { en: "sun", ua: "сонце" }, { en: "moon", ua: "місяць" }, { en: "star", ua: "зірка" },
            { en: "boy", ua: "хлопець" }, { en: "girl", ua: "дівчина" }, { en: "man", ua: "чоловік" },
            { en: "woman", ua: "жінка" }, { en: "child", ua: "дитина" }, { en: "mother", ua: "мати" },
            { en: "father", ua: "батько" }, { en: "friend", ua: "друг" }, { en: "door", ua: "двері" },
            { en: "window", ua: "вікно" }, { en: "table", ua: "стіл" }, { en: "chair", ua: "стілець" },
            { en: "bed", ua: "ліжко" }, { en: "room", ua: "кімната" }, { en: "street", ua: "вулиця" },
            { en: "city", ua: "місто" }, { en: "name", ua: "ім'я" }, { en: "time", ua: "час" }
        ],
        intermediate: [
            { en: "always", ua: "завжди" }, { en: "never", ua: "ніколи" }, { en: "sometimes", ua: "іноді" },
            { en: "often", ua: "часто" }, { en: "usually", ua: "зазвичай" }, { en: "today", ua: "сьогодні" },
            { en: "tomorrow", ua: "завтра" }, { en: "yesterday", ua: "вчора" }, { en: "now", ua: "зараз" },
            { en: "soon", ua: "скоро" }, { en: "here", ua: "тут" }, { en: "there", ua: "там" },
            { en: "everywhere", ua: "скрізь" }, { en: "nowhere", ua: "ніде" }, { en: "left", ua: "ліворуч" },
            { en: "right", ua: "праворуч" }, { en: "up", ua: "вгору" }, { en: "down", ua: "вниз" },
            { en: "forward", ua: "вперед" }, { en: "backward", ua: "назад" }, { en: "good", ua: "добре" },
            { en: "bad", ua: "погано" }, { en: "fast", ua: "швидко" }, { en: "slow", ua: "повільно" },
            { en: "early", ua: "рано" }, { en: "late", ua: "пізно" }, { en: "hard", ua: "важко" },
            { en: "easy", ua: "легко" }, { en: "far", ua: "далеко" }, { en: "near", ua: "близько" }
        ],
        advanced: [
            { en: "elaborate", ua: "складний" }, { en: "ubiquitous", ua: "всюдний" }, { en: "ephemeral", ua: "швидкоплинний" },
            { en: "resilient", ua: "стійкий" }, { en: "meticulous", ua: "ретельний" }, { en: "obsolete", ua: "застарілий" },
            { en: "lucrative", ua: "прибутковий" }, { en: "inevitable", ua: "неминучий" }, { en: "profound", ua: "глибокий" },
            { en: "subtle", ua: "тонкий" }, { en: "versatile", ua: "універсальний" }, { en: "feasible", ua: "здійсненний" },
            { en: "tangible", ua: "відчутний" }, { en: "dubious", ua: "сумнівний" }, { en: "coherent", ua: "зв'язний" },
            { en: "redundant", ua: "надлишковий" }, { en: "imperative", ua: "обов'язковий" }, { en: "plausible", ua: "правдоподібний" },
            { en: "volatile", ua: "мінливий" }, { en: "obscure", ua: "неясний" }, { en: "pristine", ua: "незайманий" },
            { en: "tedious", ua: "нудний" }, { en: "arbitrary", ua: "довільний" }, { en: "pragmatic", ua: "прагматичний" },
            { en: "candid", ua: "щирий" }, { en: "implicit", ua: "неявний" }, { en: "explicit", ua: "явний" },
            { en: "superficial", ua: "поверхневий" }, { en: "preliminary", ua: "попередній" }, { en: "reluctant", ua: "неохочий" }
        ]
    };

    let words = [];
    let currentIndex = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;
    let currentDifficulty = 'beginner';

    function getDifficultyName(val) {
        if (val === 'beginner') return "Початковий";
        if (val === 'intermediate') return "Середній";
        if (val === 'advanced') return "Високий";
    }

    function shuffleArray(array) {
        let arr = array.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function initGame() {
        words = shuffleArray(dictionaries[currentDifficulty]);
        currentIndex = 0;
        correctCount = 0;
        incorrectCount = 0;
        skippedCount = 0;
        
        $('#total-steps, .total-score-text').text(words.length);
        updateStats();
        loadWord();
    }

    function loadWord() {
        $('#current-step').text(currentIndex + 1);
        $('#word-en').text(words[currentIndex].en);
        $('#translation-input').val('').removeClass('error').focus();
        $('#validation-error').hide();
    }

    function updateStats() {
        $('#correct-count').text(correctCount);
        $('#incorrect-count').text(incorrectCount);
        $('#skipped-count-inline').text(skippedCount);
    }

    function determineLevel(correct) {
        const percentage = (correct / words.length) * 100;
        if (percentage >= 90) return "Відмінний";
        if (percentage >= 70) return "Хороший";
        if (percentage >= 40) return "Середній";
        return "Початковий";
    }

    function advanceToNextWord() {
        updateStats();
        currentIndex++;
        if (currentIndex < words.length) {
            loadWord();
        } else {
            showModal();
        }
    }

    function checkTranslation() {
        const userInput = $('#translation-input').val().trim().toLowerCase();
        
        if (userInput === "") {
            $('#validation-error').fadeIn();
            $('#translation-input').css('border-color', '#ff5252');
            return;
        }

        const correctAnswer = words[currentIndex].ua.toLowerCase();

        if (userInput === correctAnswer) {
            correctCount++;
        } else {
            incorrectCount++;
        }

        advanceToNextWord();
    }

    function skipWord() {
        skippedCount++;
        advanceToNextWord();
    }

    function showModal() {
        $('#final-difficulty').text(getDifficultyName(currentDifficulty));
        $('#final-score').text(correctCount);
        $('#skipped-score').text(skippedCount);
        $('#knowledge-level').text(determineLevel(correctCount));
        $('#result-modal').css('display', 'flex').hide().fadeIn();
    }

    $('input[name="difficulty"]').on('change', function() {
        currentDifficulty = $(this).val();
        initGame();
    });

    $('#word-card').on('click', function() {
        checkTranslation();
    });

    $('#btn-skip').on('click', function() {
        skipWord();
    });

    $('#translation-input').on('keypress', function(e) {
        if (e.which === 13) {
            checkTranslation();
        } else {
            $('#validation-error').fadeOut();
            $('#translation-input').css('border-color', '#444');
        }
    });

    $('#btn-restart').on('click', function() {
        $('#result-modal').fadeOut();
        initGame();
    });

    initGame();
});