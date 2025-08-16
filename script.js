class VirtualPet {
            constructor() {
                this.hunger = 50;
                this.happiness = 50;
                this.energy = 50;
                this.state = 'normal';
                this.lastUpdate = Date.now();
                
                this.updateDisplay();
                this.startLifeCycle();
            }

            feedPet() {
                if (this.state === 'sleeping') {
                    this.showMessage("Buddy is sleeping! 💤", 'sleeping');
                    return;
                }

                this.hunger = Math.min(100, this.hunger + 25);
                this.happiness = Math.min(100, this.happiness + 10);
                this.energy = Math.max(0, this.energy - 5);
                
                this.setState('excited');
                this.showMessage("Yum! Buddy loved the food! 🍖✨", 'happy');
                this.createHearts();
                
                setTimeout(() => {
                    if (this.state === 'excited') {
                        this.updateState();
                    }
                }, 2000);
                
                this.updateDisplay();
            }

            playWithPet() {
                if (this.state === 'sleeping') {
                    this.showMessage("Buddy is sleeping peacefully! 💤", 'sleeping');
                    return;
                }

                if (this.energy < 20) {
                    this.showMessage("Buddy is too tired to play! Let him rest. 😴", 'sad');
                    return;
                }

                this.happiness = Math.min(100, this.happiness + 30);
                this.energy = Math.max(0, this.energy - 20);
                this.hunger = Math.max(0, this.hunger - 10);
                
                this.setState('excited');
                this.showMessage("Wheee! Buddy loves playing! 🎾🌟", 'happy');
                this.createStars();
                
                setTimeout(() => {
                    if (this.state === 'excited') {
                        this.updateState();
                    }
                }, 2000);
                
                this.updateDisplay();
            }

            petSleep() {
                if (this.state === 'sleeping') {
                    this.energy = Math.min(100, this.energy + 40);
                    this.setState('normal');
                    this.showMessage("Buddy woke up refreshed! ☀️", 'happy');
                } else {
                    this.setState('sleeping');
                    this.showMessage("Buddy is taking a nap... 💤", 'sleeping');
                }
                
                this.updateDisplay();
            }

            setState(newState) {
                this.state = newState;
                const pet = document.getElementById('pet');
                pet.className = `pet ${newState}`;
            }

            updateState() {
                if (this.state === 'sleeping') return;

                if (this.happiness > 70 && this.hunger > 60 && this.energy > 40) {
                    this.setState('happy');
                } else if (this.happiness < 30 || this.hunger < 20 || this.energy < 20) {
                    this.setState('sad');
                } else {
                    this.setState('normal');
                }
            }

            startLifeCycle() {
                setInterval(() => {
                    if (this.state !== 'sleeping') {
                        this.hunger = Math.max(0, this.hunger - 2);
                        this.happiness = Math.max(0, this.happiness - 1);
                        this.energy = Math.max(0, this.energy - 1);
                    } else {
                        this.energy = Math.min(100, this.energy + 3);
                    }

                    this.updateState();
                    this.updateDisplay();
                    this.checkCriticalStates();
                }, 3000);
            }

            checkCriticalStates() {
                if (this.hunger === 0) {
                    this.showMessage("Buddy is starving! Please feed him! 🍖😢", 'sad');
                } else if (this.happiness === 0) {
                    this.showMessage("Buddy is very sad. Play with him! 🎾💔", 'sad');
                } else if (this.energy === 0) {
                    this.showMessage("Buddy is exhausted! Let him sleep! 💤😴", 'sad');
                } else if (this.hunger > 90 && this.happiness > 90 && this.energy > 90) {
                    this.showMessage("Buddy is super happy and healthy! 🌟💖", 'happy');
                }
            }

            updateDisplay() {
                document.getElementById('hungerBar').style.width = this.hunger + '%';
                document.getElementById('happinessBar').style.width = this.happiness + '%';
                document.getElementById('energyBar').style.width = this.energy + '%';
                
                document.getElementById('hungerValue').textContent = `${this.hunger}/100`;
                document.getElementById('happinessValue').textContent = `${this.happiness}/100`;
                document.getElementById('energyValue').textContent = `${this.energy}/100`;
            }

            showMessage(text, type = 'normal') {
                const messageEl = document.getElementById('message');
                messageEl.textContent = text;
                messageEl.className = `message ${type}`;
            }

            createHearts() {
                const container = document.getElementById('hearts');
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        const heart = document.createElement('div');
                        heart.className = 'heart';
                        heart.textContent = '💖';
                        heart.style.left = Math.random() * 200 + 'px';
                        heart.style.top = Math.random() * 100 + 100 + 'px';
                        container.appendChild(heart);
                        
                        setTimeout(() => {
                            heart.remove();
                        }, 2000);
                    }, i * 200);
                }
            }

            createStars() {
                const container = document.getElementById('stars');
                for (let i = 0; i < 8; i++) {
                    const star = document.createElement('div');
                    star.className = 'star';
                    star.textContent = '⭐';
                    star.style.left = Math.random() * 100 + '%';
                    star.style.top = Math.random() * 100 + '%';
                    star.style.animationDelay = Math.random() * 1000 + 'ms';
                    container.appendChild(star);
                    
                    setTimeout(() => {
                        star.remove();
                    }, 3000);
                }
            }
        }

        // Initialize the pet
        const pet = new VirtualPet();

        // Global functions for buttons
        function feedPet() {
            pet.feedPet();
        }

        function playWithPet() {
            pet.playWithPet();
        }

        function petSleep() {
            pet.petSleep();
        }

        // Add click interaction with the pet
        document.getElementById('pet').addEventListener('click', function() {
            pet.happiness = Math.min(100, pet.happiness + 5);
            pet.showMessage("Buddy loves being petted! 🥰", 'happy');
            pet.updateDisplay();
        });