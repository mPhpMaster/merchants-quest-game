# 🎮 MERCHANT'S QUEST - COMPLETE GAME

## Game Overview

**Merchant's Quest** is a fully-featured roguelike business tycoon game built with React. Players manage multiple businesses, make strategic decisions during random events, hire staff, and aim to build a merchant empire. The game features persistent progression through a prestige system and supports both English and Arabic (with RTL layout).

---

## ✨ Key Features

### Core Gameplay

- **7 Unique Businesses**: Bakery, Smithy, Tavern, Farm, Market, Library, Factory
- **20+ Procedural Events**: Trade opportunities, disasters, lucky finds, and challenges
- **Dynamic Choices**: Each event offers 2-3 meaningful decisions with different outcomes
- **Daily Cycle**: Events, income generation, expenses, and health management all simulate per day
- **Strategic Depth**: Balance business investments, staff hiring, inventory trading, and risk-taking

### Business Management

- Create businesses with different startup costs and daily income rates
- Upgrade businesses to increase income (level-based scaling)
- Manage upkeep costs that scale with difficulty
- Monitor total profit across all businesses

### Advanced Mechanics

- **Staff System**: Hire staff to boost income (+10% per staff member)
- **Health System**: Manage character health (decays daily, affected by staff and events)
- **Reputation**: Track public standing (affects event outcomes and business performance)
- **Inventory Trading**: Buy/sell 6 types of goods with dynamic market prices
- **Difficulty Modes**: Easy (50% costs, +20% income), Normal, Hard (+50% costs, -20% income)

### Progression Systems

- **10 Achievements**: Unlock by hitting specific milestones
- **High Score Tracking**: Your best game score is saved
- **Prestige System**: Earn prestige points by achieving scores ≥100k, gaining permanent starting bonuses
  - Each prestige level grants: +100g starting money, +5 reputation at start
  - Unlock new prestige levels to make subsequent games easier

### Localization

- **English & Arabic Support**: Complete UI translations
- **RTL Layout**: Automatic right-to-left layout for Arabic
- **Language Switcher**: Toggle languages anytime from menu
- **Persistent Preferences**: Your language choice saves between sessions

### Data Persistence

- High scores persist across browser sessions
- Prestige levels carry forward to future games
- Language preference remembered
- Uses browser localStorage (no server required)

---

## 🎯 How to Play

### Menu Screen

1. Choose your difficulty (Easy/Normal/Hard)
2. Select language (English/العربية)
3. View your high score and prestige level
4. Click "BEGIN QUEST" to start

### During Gameplay

1. **Each Day**: An event occurs with 2-3 choices
2. **Choose Wisely**: Your decision affects money, health, reputation, and inventory
3. **Build Businesses**: Buy businesses to generate daily income
4. **Upgrade**: Invest in upgrades to increase business income
5. **Hire Staff**: Employ workers for income bonuses (costs health)
6. **Trade Goods**: Buy/sell items as market prices fluctuate
7. **Survive**: Keep health > 0 and money > 0
8. **Progress**: Each day survived increases your score

### Game Over

- When health reaches 0: "You Died"
- When money reaches 0: "Bankrupted"
- Your final score is calculated: `Money + (Businesses × 500) + Total Profit`
- If score ≥ 100k AND beats your high score: Earn +1 Prestige!

### Prestige Bonuses

Once earned, prestige gives permanent bonuses to future games:

- **+100g gold** per prestige level (starting money boost)
- **+5 reputation** per prestige level (starting relationship boost)

Example: With 2 prestige levels, you start with +200g and +10 reputation!

---

## 🏢 Business Types

| Business | Cost | Daily Income | Upkeep | Best For |
| :--- | :--- | :--- | :--- | :--- |
| Bakery | 500g | 80g | 20g | Early game, steady income |
| Smithy | 800g | 150g | 40g | Mid game balance |
| Tavern | 1200g | 200g | 60g | High income, high cost |
| Farm | 600g | 100g | 25g | Seasonal income |
| Market | 400g | 60g | 15g | Low risk entry |
| Library | 700g | 110g | 30g | Reputation bonuses |
| Factory | 1500g | 300g | 80g | Endgame powerhouse |

**Upgrade Formula**: Level increases income by 1.25x per level. Cost = Daily Income × 1.5

---

## 🏆 10 Achievements to Unlock

1. **Millionaire** - Reach 1,000,000g in money
2. **Tycoon** - Own 10+ businesses
3. **Day 30 Survivor** - Survive 30 days
4. **Master Trader** - Collect 50+ inventory items
5. **Rich Merchant** - Reach 100,000g
6. **Staff Master** - Hire 20+ staff members
7. **Speedrunner** - Become a millionaire before day 15
8. **Iron Constitution** - Survive 50+ days with health > 80%
9. **Legendary Merchant** - Achieve a score of 500,000+
10. **Debt-Free** - Never drop below 100g during a game

---

## 📊 Game Balance

**Starting Stats**:

- Money: 1,000g (+ 100g per prestige level)
- Health: 100
- Reputation: 50 (+ 5 per prestige level)
- Day: 1

**Daily Changes**:

- Income: Sum of all business daily incomes × (1 + 0.1×staff) × difficulty_multiplier
- Costs: Sum of all business upkeeps + (5 + 1×staff) health cost
- Health: -5 base (affected by events)

**Difficulty Modifiers**:

- Easy: Income ×1.2, Costs ×0.5
- Normal: Income ×1.0, Costs ×1.0
- Hard: Income ×0.8, Costs ×1.5

---

## 🛠️ Technical Details

**Built With**:

- React 19.2.0 (UI framework)
- Vite 7.2.4 (build tool)
- lucide-react 0.562.0 (icons)
- Pure CSS-in-JS (inline styles, no external CSS framework)
- localStorage API (game persistence)

**File Structure**:

```plaintext
merchants-quest/
├── src/
│   ├── App.jsx          (Main game component - 568 lines)
│   ├── App.css          (Minimal CSS)
│   ├── main.jsx         (Entry point)
│   └── index.css        (Global styles)
├── public/              (Static assets)
├── package.json         (Dependencies)
├── vite.config.js       (Build config)
└── README.md
```

**State Management**:

- 26 useState hooks for game state
- 2 useEffect hooks for localStorage persistence
- Single component architecture (no Redux/Context needed)

---

## 🚀 Running the Game

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Opens on `http://localhost:5173` or next available port

### Production Build

```bash
npm run build
```

---

## 📱 Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requires localStorage support (all modern browsers)

---

## 🎮 Gameplay Tips

1. **Early Game**: Build cheap businesses (Market, Bakery) to generate steady income
2. **Mid Game**: Upgrade your existing businesses and hire staff
3. **Late Game**: Build expensive businesses (Factory, Tavern) for maximum income
4. **Risk Management**: Don't spend all money; keep 200g+ reserve for unexpected events
5. **Staff Strategy**: Hire staff when you have stable income (each staff = -1 health/day)
6. **Event Choices**: Sometimes taking risks for events yields big rewards
7. **Prestige Goals**: Aim for 100k+ scores to unlock prestige bonuses
8. **Difficulty**: Hard mode is much more challenging; try Normal/Easy first

---

## 🔮 Future Enhancement Ideas

- Sound effects and music
- Particle effects for income generation
- Mobile touch optimizations
- Save slots (multiple game saves)
- Leaderboard system
- More events (100+)
- NPC traders
- Seasonal events
- Building themes/aesthetics
- Multiplayer challenges

---

## 📝 Version History

### v1.0 - COMPLETE

- ✅ Full game implementation
- ✅ 7 business types
- ✅ 20+ events
- ✅ 10 achievements
- ✅ Prestige system
- ✅ English & Arabic translations
- ✅ localStorage persistence
- ✅ 3 difficulty modes
- ✅ RTL layout support

---

## 💝 Credits

Game design and implementation: Merchant's Quest Development Team

---

### Status: 🟢 PRODUCTION READY

The game is fully playable, tested, and ready for enjoyment!
Enjoy building your merchant empire! 🏛️💰
