document.addEventListener('DOMContentLoaded', () => {
    // --- Get DOM Elements ---
    const clickButton = document.getElementById('clickButton');
    const currencyDisplay = document.getElementById('currencyDisplay');
    const clickPowerDisplay = document.getElementById('clickPowerDisplay');
    const upgradesContainer = document.getElementById('upgradesContainer');
    const statsContainer = document.getElementById('statsContainer');
    const totalClicksDisplay = document.getElementById('totalClicksDisplay');
    const totalEarnedDisplay = document.getElementById('totalEarnedDisplay');
    const resetButton = document.getElementById('resetButton');

    // --- Game State ---
    let gameState = {
        currency: 0,
        clickPower: 1,
        totalClicks: 0,
        totalEarned: 0,
        upgrades: {
            clickPower: { level: 0, cost: 10, multiplier: 1.5 },
            doubleClick: { purchased: false, cost: 50, multiplier: 2 },
            tripleClick: { purchased: false, cost: 200, multiplier: 3 },
            quadrupleClick: { purchased: false, cost: 1000, multiplier: 4 },
            quintupleClick: { purchased: false, cost: 5000, multiplier: 5 },
            autoClicker: { level: 0, cost: 100, secondsPerClick: 5 },
            megaClicker: { level: 0, cost: 500, secondsPerClick: 3 },
            clickMultiplier: { level: 0, cost: 1000, multiplier: 1.5 },
            goldenClick: { level: 0, cost: 5000, multiplier: 10 },
            clickFactory: { level: 0, cost: 10000, secondsPerClick: 1 },
            timeWarp: { level: 0, cost: 50000, multiplier: 2 },
            quantumClick: { level: 0, cost: 100000, secondsPerClick: 0.2 }
        },
        autoClickers: [],
        lastSave: Date.now()
    };

    // --- Initialize Game ---
    function initGame() {
        // Don't auto-load - start fresh every time
        // loadGame(); // Commented out to reset on every page load
        resetGameState();
        updateDisplay();
        setupUpgrades();
        startAutoClickers();
        setupEventListeners();
    }
    
    // --- Reset Game State ---
    function resetGameState() {
        gameState = {
            currency: 0,
            clickPower: 1,
            totalClicks: 0,
            totalEarned: 0,
            upgrades: {
                clickPower: { level: 0, cost: 10, multiplier: 1.5 },
                doubleClick: { purchased: false, cost: 50, multiplier: 2 },
                tripleClick: { purchased: false, cost: 200, multiplier: 3 },
                quadrupleClick: { purchased: false, cost: 1000, multiplier: 4 },
                quintupleClick: { purchased: false, cost: 5000, multiplier: 5 },
                autoClicker: { level: 0, cost: 100, secondsPerClick: 5 },
                megaClicker: { level: 0, cost: 500, secondsPerClick: 3 },
                clickMultiplier: { level: 0, cost: 1000, multiplier: 1.5 },
                goldenClick: { level: 0, cost: 5000, multiplier: 10 },
                clickFactory: { level: 0, cost: 10000, secondsPerClick: 1 },
                timeWarp: { level: 0, cost: 50000, multiplier: 2 },
                quantumClick: { level: 0, cost: 100000, secondsPerClick: 0.2 }
            },
            autoClickers: [],
            lastSave: Date.now()
        };
    }

    // --- Click Handler ---
    function handleClick() {
        const earnings = calculateClickEarnings();
        gameState.currency += earnings;
        gameState.totalClicks++;
        gameState.totalEarned += earnings;
        
        // Visual feedback
        createClickEffect(event);
        updateDisplay();
        saveGame();
    }

    // --- Calculate Click Earnings ---
    function calculateClickEarnings() {
        let baseEarnings = gameState.clickPower;
        
        // Apply multipliers from binary upgrades (purchased or not)
        if (gameState.upgrades.doubleClick.purchased) {
            baseEarnings *= gameState.upgrades.doubleClick.multiplier;
        }
        if (gameState.upgrades.tripleClick.purchased) {
            baseEarnings *= gameState.upgrades.tripleClick.multiplier;
        }
        if (gameState.upgrades.quadrupleClick.purchased) {
            baseEarnings *= gameState.upgrades.quadrupleClick.multiplier;
        }
        if (gameState.upgrades.quintupleClick.purchased) {
            baseEarnings *= gameState.upgrades.quintupleClick.multiplier;
        }
        
        // Apply leveled multipliers
        if (gameState.upgrades.clickMultiplier.level > 0) {
            baseEarnings *= Math.pow(gameState.upgrades.clickMultiplier.multiplier, gameState.upgrades.clickMultiplier.level);
        }
        if (gameState.upgrades.goldenClick.level > 0) {
            // Golden click has a 5% chance to activate
            if (Math.random() < 0.05) {
                baseEarnings *= gameState.upgrades.goldenClick.multiplier;
                showGoldenClick();
            }
        }
        if (gameState.upgrades.timeWarp.level > 0) {
            baseEarnings *= Math.pow(gameState.upgrades.timeWarp.multiplier, gameState.upgrades.timeWarp.level);
        }
        
        return Math.floor(baseEarnings);
    }

    // --- Create Click Visual Effect ---
    function createClickEffect(event) {
        const clickEffect = document.createElement('div');
        clickEffect.className = 'click-effect';
        clickEffect.textContent = `+${calculateClickEarnings()}`;
        
        const rect = clickButton.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        clickEffect.style.left = `${x}px`;
        clickEffect.style.top = `${y}px`;
        
        clickButton.appendChild(clickEffect);
        
        setTimeout(() => {
            clickEffect.remove();
        }, 1000);
    }

    // --- Show Golden Click Effect ---
    function showGoldenClick() {
        const goldenEffect = document.createElement('div');
        goldenEffect.className = 'golden-click-effect';
        goldenEffect.textContent = '✨ GOLDEN CLICK! ✨';
        document.body.appendChild(goldenEffect);
        
        setTimeout(() => {
            goldenEffect.remove();
        }, 2000);
    }

    // --- Setup Upgrades ---
    function setupUpgrades() {
        upgradesContainer.innerHTML = '';
        
        const upgradeList = [
            { id: 'clickPower', name: 'Click Power', description: 'Increases base click earnings', icon: '💪' },
            { id: 'doubleClick', name: 'Double Click', description: 'Doubles your click earnings', icon: '✌️' },
            { id: 'tripleClick', name: 'Triple Click', description: 'Triples your click earnings', icon: '🤟' },
            { id: 'quadrupleClick', name: 'Quadruple Click', description: 'Quadruples your click earnings', icon: '🖐️' },
            { id: 'quintupleClick', name: 'Quintuple Click', description: 'Quintuples your click earnings', icon: '🖐️' },
            { id: 'autoClicker', name: 'Auto Clicker', description: 'Automatically clicks once every 5 seconds', icon: '🤖' },
            { id: 'megaClicker', name: 'Mega Clicker', description: 'Auto clicks once every 3 seconds', icon: '⚡' },
            { id: 'clickMultiplier', name: 'Click Multiplier', description: 'Multiplies all earnings by 1.5x', icon: '📈' },
            { id: 'goldenClick', name: 'Golden Click', description: '5% chance for 10x earnings', icon: '✨' },
            { id: 'clickFactory', name: 'Click Factory', description: 'Auto clicks once per second', icon: '🏭' },
            { id: 'timeWarp', name: 'Time Warp', description: 'Doubles all earnings', icon: '⏰' },
            { id: 'quantumClick', name: 'Quantum Click', description: 'Auto clicks 5 times per second', icon: '🌌' }
        ];
        
        upgradeList.forEach(upgrade => {
            const upgradeElement = createUpgradeElement(upgrade);
            upgradesContainer.appendChild(upgradeElement);
        });
    }

    // --- Create Upgrade Element ---
    function createUpgradeElement(upgrade) {
        const div = document.createElement('div');
        div.className = 'upgrade-item';
        div.id = `upgrade-${upgrade.id}`;
        
        const upgradeData = gameState.upgrades[upgrade.id];
        const isBinary = upgradeData.purchased !== undefined;
        const isPurchased = isBinary && upgradeData.purchased;
        const canAfford = gameState.currency >= upgradeData.cost && !isPurchased;
        
        div.innerHTML = `
            <div class="upgrade-icon">${upgrade.icon}</div>
            <div class="upgrade-info">
                <h3>${upgrade.name} ${isBinary ? (isPurchased ? '<span class="level-badge">Owned</span>' : '') : `<span class="level-badge">Lv. ${upgradeData.level}</span>`}</h3>
                <p>${upgrade.description}</p>
                ${!isBinary && upgradeData.level > 0 ? `<p class="upgrade-effect">Current: ${getUpgradeEffect(upgrade.id)}</p>` : ''}
                ${isBinary && isPurchased ? '<p class="upgrade-effect">Active</p>' : ''}
            </div>
            <button class="upgrade-btn ${canAfford ? '' : 'disabled'}" 
                    onclick="buyUpgrade('${upgrade.id}')" 
                    ${!canAfford || isPurchased ? 'disabled' : ''}>
                ${isPurchased ? 'Owned' : `Buy: ${formatNumber(upgradeData.cost)}`}
            </button>
        `;
        
        return div;
    }

    // --- Get Upgrade Effect Description ---
    function getUpgradeEffect(upgradeId) {
        const upgrade = gameState.upgrades[upgradeId];
        switch(upgradeId) {
            case 'clickPower':
                return `+${Math.floor(Math.pow(upgrade.multiplier, upgrade.level))} per click`;
            case 'autoClicker':
            case 'megaClicker':
            case 'clickFactory':
            case 'quantumClick':
                const totalClicks = upgrade.level;
                const secondsPerClick = upgrade.secondsPerClick;
                if (totalClicks === 0) return 'Not active';
                if (secondsPerClick < 1) {
                    // For clicks faster than 1 per second, show clicks per second
                    const clicksPerSecond = 1 / secondsPerClick;
                    return `${totalClicks * clicksPerSecond} click${totalClicks * clicksPerSecond > 1 ? 's' : ''} per second`;
                } else if (secondsPerClick === 1) {
                    return `${totalClicks} click${totalClicks > 1 ? 's' : ''} per second`;
                } else {
                    return `${totalClicks} click${totalClicks > 1 ? 's' : ''} every ${secondsPerClick} seconds`;
                }
            case 'clickMultiplier':
                return `${Math.pow(upgrade.multiplier, upgrade.level).toFixed(1)}x multiplier`;
            case 'timeWarp':
                return `${Math.pow(upgrade.multiplier, upgrade.level).toFixed(1)}x all earnings`;
            default:
                return 'Active';
        }
    }

    // --- Buy Upgrade ---
    window.buyUpgrade = function(upgradeId) {
        const upgrade = gameState.upgrades[upgradeId];
        const isBinary = upgrade.purchased !== undefined;
        
        // Check if binary upgrade is already purchased
        if (isBinary && upgrade.purchased) {
            return;
        }
        
        if (gameState.currency >= upgrade.cost) {
            gameState.currency -= upgrade.cost;
            
            // Handle binary upgrades (purchased once)
            if (isBinary) {
                upgrade.purchased = true;
            } else {
                // Handle leveled upgrades
                upgrade.level++;
                
                // Increase cost for next level
                upgrade.cost = Math.floor(upgrade.cost * 1.5);
                
                // Handle special upgrades
                if (upgradeId === 'clickPower') {
                    gameState.clickPower += Math.floor(Math.pow(upgrade.multiplier, upgrade.level));
                }
                
                // Add auto-clickers
                if (upgradeId === 'autoClicker' || upgradeId === 'megaClicker' || 
                    upgradeId === 'clickFactory' || upgradeId === 'quantumClick') {
                    addAutoClicker(upgradeId, upgrade.secondsPerClick);
                }
            }
            
            updateDisplay();
            setupUpgrades();
            saveGame();
        }
    };

    // --- Add Auto Clicker ---
    function addAutoClicker(type, secondsPerClick) {
        gameState.autoClickers.push({
            type: type,
            secondsPerClick: secondsPerClick,
            lastClickTime: Date.now()
        });
    }

    // --- Start Auto Clickers ---
    function startAutoClickers() {
        // Check every 100ms for auto-clicks
        setInterval(() => {
            const now = Date.now();
            
            gameState.autoClickers.forEach(clicker => {
                const timeSinceLastClick = (now - clicker.lastClickTime) / 1000; // Convert to seconds
                const clickInterval = clicker.secondsPerClick; // seconds between clicks
                
                if (timeSinceLastClick >= clickInterval) {
                    // Trigger a click
                    performAutoClick();
                    clicker.lastClickTime = now;
                }
            });
        }, 100); // Check every 100ms
    }

    // --- Perform Auto Click ---
    function performAutoClick() {
        const earnings = calculateClickEarnings();
        gameState.currency += earnings;
        gameState.totalClicks++;
        gameState.totalEarned += earnings;
        
        updateDisplay();
        // Save less frequently for auto-clicks to avoid performance issues
        if (Math.random() < 0.01) { // 1% chance to save per auto-click
            saveGame();
        }
    }

    // --- Update Display ---
    function updateDisplay() {
        currencyDisplay.textContent = formatNumber(gameState.currency);
        clickPowerDisplay.textContent = formatNumber(calculateClickEarnings());
        totalClicksDisplay.textContent = formatNumber(gameState.totalClicks);
        totalEarnedDisplay.textContent = formatNumber(gameState.totalEarned);
        
        // Update upgrade buttons
        setupUpgrades();
    }

    // --- Format Number ---
    function formatNumber(num) {
        if (num >= 1e33) return (num / 1e33).toFixed(2) + ' Dec';
        if (num >= 1e30) return (num / 1e30).toFixed(2) + ' Non';
        if (num >= 1e27) return (num / 1e27).toFixed(2) + ' Oct';
        if (num >= 1e24) return (num / 1e24).toFixed(2) + ' Sept';
        if (num >= 1e21) return (num / 1e21).toFixed(2) + ' Sext';
        if (num >= 1e18) return (num / 1e18).toFixed(2) + ' Quint';
        if (num >= 1e15) return (num / 1e15).toFixed(2) + ' Quad';
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
        return Math.floor(num).toLocaleString();
    }

    // --- Save Game ---
    function saveGame() {
        gameState.lastSave = Date.now();
        localStorage.setItem('clickerGameSave', JSON.stringify(gameState));
    }

    // --- Load Game ---
    function loadGame() {
        const saved = localStorage.getItem('clickerGameSave');
        if (saved) {
            try {
                const loadedState = JSON.parse(saved);
                
                // Migrate old save format to new format
                if (loadedState.upgrades) {
                    // Convert old double/triple click from level to purchased
                    if (loadedState.upgrades.doubleClick && loadedState.upgrades.doubleClick.level !== undefined) {
                        loadedState.upgrades.doubleClick = {
                            purchased: loadedState.upgrades.doubleClick.level > 0,
                            cost: loadedState.upgrades.doubleClick.cost || 50,
                            multiplier: 2
                        };
                    }
                    if (loadedState.upgrades.tripleClick && loadedState.upgrades.tripleClick.level !== undefined) {
                        loadedState.upgrades.tripleClick = {
                            purchased: loadedState.upgrades.tripleClick.level > 0,
                            cost: loadedState.upgrades.tripleClick.cost || 200,
                            multiplier: 3
                        };
                    }
                    
                    // Add new upgrades if they don't exist
                    if (!loadedState.upgrades.quadrupleClick) {
                        loadedState.upgrades.quadrupleClick = { purchased: false, cost: 1000, multiplier: 4 };
                    }
                    if (!loadedState.upgrades.quintupleClick) {
                        loadedState.upgrades.quintupleClick = { purchased: false, cost: 5000, multiplier: 5 };
                    }
                    
                    // Migrate old properties to secondsPerClick
                    if (loadedState.upgrades.autoClicker) {
                        if (loadedState.upgrades.autoClicker.clicksPerSecond !== undefined) {
                            delete loadedState.upgrades.autoClicker.clicksPerSecond;
                        }
                        if (!loadedState.upgrades.autoClicker.secondsPerClick) {
                            loadedState.upgrades.autoClicker.secondsPerClick = 5;
                        }
                        if (loadedState.upgrades.autoClicker.income !== undefined) {
                            delete loadedState.upgrades.autoClicker.income;
                        }
                    }
                    if (loadedState.upgrades.megaClicker) {
                        if (loadedState.upgrades.megaClicker.clicksPerSecond !== undefined) {
                            delete loadedState.upgrades.megaClicker.clicksPerSecond;
                        }
                        if (!loadedState.upgrades.megaClicker.secondsPerClick) {
                            loadedState.upgrades.megaClicker.secondsPerClick = 3;
                        }
                        if (loadedState.upgrades.megaClicker.income !== undefined) {
                            delete loadedState.upgrades.megaClicker.income;
                        }
                    }
                    if (loadedState.upgrades.clickFactory) {
                        if (loadedState.upgrades.clickFactory.clicksPerSecond !== undefined) {
                            delete loadedState.upgrades.clickFactory.clicksPerSecond;
                        }
                        if (!loadedState.upgrades.clickFactory.secondsPerClick) {
                            loadedState.upgrades.clickFactory.secondsPerClick = 1;
                        }
                        if (loadedState.upgrades.clickFactory.income !== undefined) {
                            delete loadedState.upgrades.clickFactory.income;
                        }
                    }
                    if (loadedState.upgrades.quantumClick) {
                        if (loadedState.upgrades.quantumClick.clicksPerSecond !== undefined) {
                            delete loadedState.upgrades.quantumClick.clicksPerSecond;
                        }
                        if (!loadedState.upgrades.quantumClick.secondsPerClick) {
                            loadedState.upgrades.quantumClick.secondsPerClick = 0.2; // 5 clicks per second
                        }
                        if (loadedState.upgrades.quantumClick.income !== undefined) {
                            delete loadedState.upgrades.quantumClick.income;
                        }
                    }
                }
                
                gameState = { ...gameState, ...loadedState };
                
                // Rebuild auto-clickers
                gameState.autoClickers = [];
                Object.keys(gameState.upgrades).forEach(upgradeId => {
                    const upgrade = gameState.upgrades[upgradeId];
                    if (upgrade.level > 0 && (upgradeId === 'autoClicker' || upgradeId === 'megaClicker' || 
                        upgradeId === 'clickFactory' || upgradeId === 'quantumClick')) {
                        for (let i = 0; i < upgrade.level; i++) {
                            addAutoClicker(upgradeId, upgrade.secondsPerClick);
                        }
                    }
                });
            } catch (e) {
                console.error('Error loading game:', e);
            }
        }
    }

    // --- Reset Game ---
    function resetGame() {
        if (confirm('Are you sure you want to reset? All progress will be lost!')) {
            localStorage.removeItem('clickerGameSave');
            resetGameState();
            // Clear auto-clickers
            gameState.autoClickers = [];
            updateDisplay();
            setupUpgrades();
            showNotification('Game reset!');
        }
    }

    // --- Setup Event Listeners ---
    function setupEventListeners() {
        clickButton.addEventListener('click', handleClick);
        
        if (resetButton) {
            resetButton.addEventListener('click', resetGame);
        }
        
        // Keyboard shortcut for clicking (Spacebar)
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                e.preventDefault();
                clickButton.click();
            }
        });
    }

    // --- Show Notification ---
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // --- Initialize ---
    initGame();
    
    // Auto-save every 30 seconds
    setInterval(() => {
        saveGame();
    }, 30000);
});
