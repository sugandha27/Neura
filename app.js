// Guardian Angel JavaScript Application
// A spiritual companion to uplift your mood and soul

class GuardianAngel {
    constructor() {
        this.gratitudes = this.loadData('gratitudes') || [];
        this.kindnessActs = this.loadData('kindnessActs') || [];
        this.breathingActive = false;
        this.breathingInterval = null;
        
        this.affirmations = [
            "I am worthy of love and respect exactly as I am.",
            "My feelings are valid, and I honor them.",
            "I choose peace and release what I cannot control.",
            "I am growing and learning every single day.",
            "I deserve to take up space in this world.",
            "My presence is a gift to those around me.",
            "I am enough, right here, right now.",
            "I trust in my ability to navigate life's challenges.",
            "I am surrounded by love and divine light.",
            "I release all that no longer serves my highest good.",
            "Every breath I take fills me with calm and peace.",
            "I am deserving of all the good things coming my way.",
            "My heart is open to giving and receiving love.",
            "I choose to see beauty in every moment.",
            "I am connected to the infinite wisdom of the universe.",
            "I forgive myself and embrace my imperfections.",
            "My spirit is strong, my soul is bright.",
            "I radiate positive energy wherever I go.",
            "I am grateful for this precious moment.",
            "Divine love flows through me and heals me."
        ];
        
        this.moodResponses = {
            joyful: [
                "How wonderful! 🌟 Your joy is contagious. Share this beautiful energy with the world today!",
                "Your happiness lights up the universe! ✨ May this feeling stay with you throughout the day.",
                "Embrace this joy! 💫 You deserve every moment of happiness you're experiencing."
            ],
            peaceful: [
                "What a blessing to feel at peace. 🕊️ Carry this serenity with you like a gentle light.",
                "Peace is a precious gift. 🌸 Take a moment to appreciate this calm within you.",
                "Your peaceful energy is healing. ☮️ The world needs more of this tranquility."
            ],
            sad: [
                "I see you, and your feelings matter. 💙 It's okay to feel sad. This too shall pass, dear one.",
                "Sadness is part of being human. 🌧️ Be gentle with yourself. Brighter days are coming.",
                "Your tears water the seeds of your growth. 🌱 You are stronger than you know."
            ],
            anxious: [
                "Take a deep breath with me. 🌬️ You are safe in this moment. Everything will unfold as it should.",
                "Anxiety is uncomfortable, but temporary. 🦋 Ground yourself in this present moment.",
                "You've survived 100% of your difficult days. 💪 This feeling will pass, I promise."
            ],
            angry: [
                "Your anger is valid. 🔥 Feel it, acknowledge it, then let it transform into something productive.",
                "Frustration shows you care deeply. ⚡ Channel this energy wisely, dear one.",
                "It's okay to be angry. 🌪️ Take space to process these feelings without judgment."
            ],
            tired: [
                "Rest is not weakness, it's wisdom. 🌙 Honor your body's need for restoration.",
                "You've been working so hard. 😴 Give yourself permission to rest and recharge.",
                "Fatigue is your body's way of asking for care. 💤 Listen to it with compassion."
            ]
        };
        
        this.bibleVerses = {
            joyful: [
                "\"This is the day that the Lord has made; let us rejoice and be glad in it.\" - Psalm 118:24",
                "\"Rejoice in the Lord always; again I will say, rejoice.\" - Philippians 4:4",
                "\"The joy of the Lord is your strength.\" - Nehemiah 8:10",
                "\"A joyful heart is good medicine, but a crushed spirit dries up the bones.\" - Proverbs 17:22",
                "\"You make known to me the path of life; in your presence there is fullness of joy.\" - Psalm 16:11"
            ],
            peaceful: [
                "\"Peace I leave with you; my peace I give to you. Not as the world gives do I give to you.\" - John 14:27",
                "\"You will keep in perfect peace those whose minds are steadfast, because they trust in you.\" - Isaiah 26:3",
                "\"Let the peace of Christ rule in your hearts.\" - Colossians 3:15",
                "\"The Lord gives strength to his people; the Lord blesses his people with peace.\" - Psalm 29:11",
                "\"And the peace of God, which surpasses all understanding, will guard your hearts.\" - Philippians 4:7"
            ],
            sad: [
                "\"The Lord is close to the brokenhearted and saves those who are crushed in spirit.\" - Psalm 34:18",
                "\"Blessed are those who mourn, for they shall be comforted.\" - Matthew 5:4",
                "\"He heals the brokenhearted and binds up their wounds.\" - Psalm 147:3",
                "\"Weeping may tarry for the night, but joy comes with the morning.\" - Psalm 30:5",
                "\"Cast all your anxiety on him because he cares for you.\" - 1 Peter 5:7",
                "\"The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.\" - Psalm 23:1-2"
            ],
            anxious: [
                "\"Do not be anxious about anything, but in everything by prayer present your requests to God.\" - Philippians 4:6",
                "\"When I am afraid, I put my trust in you.\" - Psalm 56:3",
                "\"Fear not, for I am with you; be not dismayed, for I am your God.\" - Isaiah 41:10",
                "\"Cast all your anxiety on him because he cares for you.\" - 1 Peter 5:7",
                "\"God is our refuge and strength, a very present help in trouble.\" - Psalm 46:1",
                "\"Do not fear, for I have redeemed you; I have called you by name, you are mine.\" - Isaiah 43:1"
            ],
            angry: [
                "\"Be angry and do not sin; do not let the sun go down on your anger.\" - Ephesians 4:26",
                "\"A soft answer turns away wrath, but a harsh word stirs up anger.\" - Proverbs 15:1",
                "\"Refrain from anger, and forsake wrath! Fret not yourself; it tends only to evil.\" - Psalm 37:8",
                "\"Know this, my beloved brothers: let every person be quick to hear, slow to speak, slow to anger.\" - James 1:19",
                "\"The Lord is merciful and gracious, slow to anger and abounding in steadfast love.\" - Psalm 103:8"
            ],
            tired: [
                "\"Come to me, all who labor and are heavy laden, and I will give you rest.\" - Matthew 11:28",
                "\"He gives power to the faint, and to him who has no might he increases strength.\" - Isaiah 40:29",
                "\"My soul finds rest in God alone; my salvation comes from him.\" - Psalm 62:1",
                "\"In peace I will both lie down and sleep; for you alone, O Lord, make me dwell in safety.\" - Psalm 4:8",
                "\"Even youths shall faint and be weary, but they who wait for the Lord shall renew their strength.\" - Isaiah 40:30-31",
                "\"It is in vain that you rise up early and go late to rest. He gives to his beloved sleep.\" - Psalm 127:2"
            ]
        };
        
        this.init();
    }

    init() {
        this.renderGratitudes();
        this.renderKindness();
        this.showAffirmation();
    }

    loadData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    // Mood Response
    selectMood(emoji, mood) {
        const responses = this.moodResponses[mood];
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        const verses = this.bibleVerses[mood];
        const verse = verses[Math.floor(Math.random() * verses.length)];
        
        const responseDiv = document.getElementById('moodResponse');
        
        responseDiv.innerHTML = `
            <div style="margin-bottom: 15px;">
                ${emoji} ${response}
            </div>
            <div style="padding: 15px; background: rgba(255, 255, 255, 0.3); border-radius: 8px; border-left: 3px solid #fff; font-style: italic;">
                📖 ${verse}
            </div>
        `;
        responseDiv.classList.add('show');
        
        // Save mood
        this.saveMood(mood);
    }

    saveMood(mood) {
        const moods = this.loadData('moods') || [];
        moods.push({
            mood: mood,
            timestamp: new Date().toISOString()
        });
        this.saveData('moods', moods);
    }

    // Gratitude
    addGratitude(text) {
        if (!text) {
            alert('Please share what you\'re grateful for!');
            return;
        }

        const gratitude = {
            id: Date.now(),
            text: text,
            created: new Date().toISOString()
        };

        this.gratitudes.unshift(gratitude);
        this.saveData('gratitudes', this.gratitudes);
        this.renderGratitudes();
        
        document.getElementById('gratitudeText').value = '';
    }

    deleteGratitude(id) {
        this.gratitudes = this.gratitudes.filter(g => g.id !== id);
        this.saveData('gratitudes', this.gratitudes);
        this.renderGratitudes();
    }

    renderGratitudes() {
        const container = document.getElementById('gratitudeList');
        container.innerHTML = '';

        if (this.gratitudes.length === 0) {
            container.innerHTML = '<p style="color: #888; text-align: center;">Start your gratitude journey...</p>';
            return;
        }

        this.gratitudes.slice(0, 10).forEach(gratitude => {
            const div = document.createElement('div');
            div.className = 'item';
            
            const date = new Date(gratitude.created);
            const formattedTime = date.toLocaleDateString();

            div.innerHTML = `
                <div class="item-content">
                    <div class="item-text">🙏 ${gratitude.text}</div>
                    <div class="item-time">${formattedTime}</div>
                </div>
                <div class="item-actions">
                    <button class="btn-delete" onclick="guardianAngel.deleteGratitude(${gratitude.id})">🗑️</button>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // Affirmations
    showAffirmation() {
        const affirmation = this.affirmations[Math.floor(Math.random() * this.affirmations.length)];
        document.getElementById('affirmationBox').innerHTML = `✨ ${affirmation} ✨`;
    }

    // Breathing Exercise
    startBreathing() {
        const circle = document.querySelector('.breathing-circle');
        const text = document.querySelector('.breathing-text');
        const btn = document.getElementById('breathingBtn');
        
        if (this.breathingActive) {
            this.stopBreathing();
            return;
        }

        this.breathingActive = true;
        btn.textContent = 'Stop Exercise';
        
        let phase = 0;
        const phases = [
            { text: 'Breathe in...', class: 'inhale', duration: 4000 },
            { text: 'Hold...', class: 'inhale', duration: 4000 },
            { text: 'Breathe out...', class: 'exhale', duration: 4000 },
            { text: 'Rest...', class: 'exhale', duration: 2000 }
        ];

        const runPhase = () => {
            if (!this.breathingActive) return;
            
            const currentPhase = phases[phase];
            text.textContent = currentPhase.text;
            circle.className = `breathing-circle ${currentPhase.class}`;
            
            setTimeout(() => {
                phase = (phase + 1) % phases.length;
                runPhase();
            }, currentPhase.duration);
        };

        runPhase();
    }

    stopBreathing() {
        this.breathingActive = false;
        const circle = document.querySelector('.breathing-circle');
        const text = document.querySelector('.breathing-text');
        const btn = document.getElementById('breathingBtn');
        
        circle.className = 'breathing-circle';
        text.textContent = 'Click below to begin';
        btn.textContent = 'Start Breathing Exercise';
    }

    // Self-Love Acts
    addKindness(text) {
        if (!text) {
            alert('Please share your act of self-love!');
            return;
        }

        const kindness = {
            id: Date.now(),
            text: text,
            completed: false,
            created: new Date().toISOString()
        };

        this.kindnessActs.push(kindness);
        this.saveData('kindnessActs', this.kindnessActs);
        this.renderKindness();
        
        document.getElementById('kindnessText').value = '';
    }

    deleteKindness(id) {
        this.kindnessActs = this.kindnessActs.filter(k => k.id !== id);
        this.saveData('kindnessActs', this.kindnessActs);
        this.renderKindness();
    }

    completeKindness(id) {
        const kindness = this.kindnessActs.find(k => k.id === id);
        if (kindness) {
            kindness.completed = !kindness.completed;
            this.saveData('kindnessActs', this.kindnessActs);
            this.renderKindness();
        }
    }

    renderKindness() {
        const container = document.getElementById('kindnessList');
        container.innerHTML = '';

        if (this.kindnessActs.length === 0) {
            container.innerHTML = '<p style="color: #888; text-align: center;">What will you do for yourself today?</p>';
            return;
        }

        this.kindnessActs.forEach(kindness => {
            const div = document.createElement('div');
            div.className = `item ${kindness.completed ? 'completed' : ''}`;

            div.innerHTML = `
                <div class="item-content">
                    <div class="item-text">💖 ${kindness.text}</div>
                </div>
                <div class="item-actions">
                    <button class="btn-complete" onclick="guardianAngel.completeKindness(${kindness.id})">
                        ${kindness.completed ? '↩️' : '✓'}
                    </button>
                    <button class="btn-delete" onclick="guardianAngel.deleteKindness(${kindness.id})">🗑️</button>
                </div>
            `;
            container.appendChild(div);
        });
    }
}

// Initialize the application
const guardianAngel = new GuardianAngel();

// Global functions for HTML onclick events
function selectMood(emoji, mood) {
    guardianAngel.selectMood(emoji, mood);
}

function addGratitude() {
    const text = document.getElementById('gratitudeText').value.trim();
    guardianAngel.addGratitude(text);
}

function getNewAffirmation() {
    guardianAngel.showAffirmation();
}

function startBreathing() {
    guardianAngel.startBreathing();
}

function addKindness() {
    const text = document.getElementById('kindnessText').value.trim();
    guardianAngel.addKindness(text);
}
