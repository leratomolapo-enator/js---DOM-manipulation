        const generateButton = document.getElementById('generateButton');
        const resetButton = document.getElementById('resetButton');
        const spellArea = document.getElementById('spellArea');
        const ingredientsList = document.getElementById('ingredientsList');

        const colors = ['#ADD8E6', '#E6E6FA', '#FFB6C1'];

        function getRandomIngredient() {
            const ingredients = ingredientsList.getElementsByTagName('li');
            const randomIndex = Math.floor(Math.random() * ingredients.length);
            return ingredients[randomIndex].textContent;
        }

        function getRandomColor() {
            const randomIndex = Math.floor(Math.random() * colors.length);
            return colors[randomIndex];
        }

        function countdown(callback) {
            let count = 3;
            
            const countdownInterval = setInterval(function() {
                spellArea.textContent = count;
                count--;
                
                if (count < 1) {
                    clearInterval(countdownInterval);
                    callback();
                }
            }, 1000);
        }

        function generateSpell() {
            countdown(function() {
                const ingredient = getRandomIngredient();
                spellArea.style.backgroundColor = getRandomColor();
                spellArea.textContent = '✨ Your magical spell contains: ' + ingredient + ' ✨';
            });
        }

        function resetSpell() {
            spellArea.textContent = 'Click the button below to generate a magical spell!';
            spellArea.style.backgroundColor = 'white';
        }

        generateButton.addEventListener('click', generateSpell);
        resetButton.addEventListener('click', resetSpell);