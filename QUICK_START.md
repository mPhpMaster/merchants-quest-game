# 🎮 MERCHANT'S QUEST - QUICK START GUIDE

## 🚀 Getting Started

### The Game is Already Running

**Open in browser**: [http://localhost:5174/](http://localhost:5174/)

The development server is currently active and serving the game.

---

## 📚 Documentation Files

Read these files to understand the game better:

1. **[COMPLETION_REPORT.md](COMPLETION_REPORT.md)** - Full implementation summary
   - Project status and completion details
   - All features implemented
   - Technical statistics and verification

2. **[GAME_GUIDE.md](GAME_GUIDE.md)** - Complete game manual
   - How to play instructions
   - Business types and strategies
   - 10 achievements to unlock
   - Game balance information
   - Gameplay tips

3. **[COMPLETION_CHECKLIST.md](COMPLETION_CHECKLIST.md)** - Feature checklist
   - All completed features marked ✅
   - Testing verification
   - Code statistics

4. **[README.md](README.md)** - Project overview

---

## 🎮 How to Play (Quick Version)

### Menu Screen

1. Pick difficulty: **Easy** (best income), **Normal** (balanced), **Hard** (challenge)
2. Choose language: **English** or **العربية** (Arabic with RTL)
3. See your **High Score** and **Prestige Level**
4. Click **BEGIN QUEST** to start

### Gameplay

- **Each day**: A random event occurs
- **Make choices**: Pick one of 2-3 options
- **Build businesses**: Spend money to create income sources
- **Upgrade**: Boost business income by paying upgrade costs
- **Hire staff**: Workers increase income (but cost 1 health/day)
- **Trade**: Buy/sell goods as prices fluctuate
- **Survive**: Keep health > 0 and money > 0

### Goal

- Last as many days as possible
- Build a profit empire
- Achieve a high score (100k+ unlocks prestige!)
- Unlock all 10 achievements

---

## 💾 What Gets Saved

Your progress automatically saves in browser storage:

- ✅ **High Score**: Your best game score
- ✅ **Prestige Level**: Permanent upgrade system
- ✅ **Language**: Your preferred language

These persist across browser sessions!

---

## 🌟 Prestige System

**What is Prestige?**

- Earned by achieving a score ≥ 100,000g AND beating your high score
- Gives permanent bonuses to all future games

### Prestige Bonuses

- +100g starting money per prestige level
- +5 reputation per prestige level

**Example**:

- Prestige Level 0: Start with 1,000g, 50 rep
- Prestige Level 1: Start with 1,100g, 55 rep
- Prestige Level 3: Start with 1,300g, 65 rep

---

## 🏢 Business Types (Quick Reference)

| Business | Cost | Income | Upkeep | Early/Late |
| :--- | :--- | :--- | :--- | :--- |
| Market | 400g | 60g | 15g | Early |
| Bakery | 500g | 80g | 20g | Early |
| Farm | 600g | 100g | 25g | Early |
| Library | 700g | 110g | 30g | Mid |
| Smithy | 800g | 150g | 40g | Mid |
| Tavern | 1200g | 200g | 60g | Mid/Late |
| Factory | 1500g | 300g | 80g | Late |

**Tip**: Start with cheap businesses, upgrade them, then build expensive ones later!

---

## 🏆 Achievement Checklist

Can you unlock all 10?

- [ ] Millionaire (reach 1M gold)
- [ ] Tycoon (own 10+ businesses)
- [ ] Day 30 Survivor (survive 30 days)
- [ ] Master Trader (collect 50+ items)
- [ ] Rich Merchant (reach 100k gold)
- [ ] Staff Master (hire 20+ staff)
- [ ] Speedrunner (millionaire by day 15)
- [ ] Iron Constitution (50+ days at 80%+ health)
- [ ] Legendary Merchant (score 500k+)
- [ ] Debt-Free (never drop below 100g)

---

## ⚙️ Commands

### Run Game (Already Running)

```bash
npm run dev
```

Server: <http://localhost:5174/>

### Build for Production

```bash
npm run build
```

Creates optimized version in `dist/` folder

### Stop Dev Server

Press `Ctrl+C` in terminal

---

## 🔧 Technical Details

**Technology Stack**:

- React 19.2.0 (UI framework)
- Vite 7.3.1 (build tool)
- lucide-react 0.562.0 (icons)
- Pure CSS-in-JS (no external CSS framework)
- localStorage (game persistence)

**Browser Support**:

- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

---

## 🎯 Game Strategy Tips

### Early Game (Days 1-10)

1. Build cheap businesses first (Market, Bakery)
2. Focus on steady income (+100g/day is good)
3. Don't hire staff yet - save money
4. Accept risky events only if flush with cash

### Mid Game (Days 11-20)

1. Upgrade existing businesses
2. Build 1-2 mid-cost businesses (Smithy, Farm)
3. Consider hiring 2-3 staff for income boost
4. Trade inventory when prices are favorable

### Late Game (Days 21+)

1. Upgrade everything to high levels
2. Build expensive businesses (Factory, Tavern)
3. Hire more staff (10+) for exponential income
4. Aim for 100k+ score to earn prestige
5. Watch health carefully - manage daily decay

### Prestige Strategy

1. Aim for scores of 100k+
2. Build businesses early and upgrade heavily
3. Use prestige bonuses for easier subsequent games
4. With prestige 5+, try Hard difficulty!

---

## 💡 FAQ

**Q: How do I earn prestige?**
A: Achieve a score ≥ 100,000g AND beat your current high score. You'll gain +1 prestige!

**Q: Does my save persist if I close the browser?**
A: Yes! High score, prestige, and language preference are saved to browser storage.

**Q: Can I play in multiple languages?**
A: Yes! Switch between English and Arabic anytime from the menu. Arabic includes RTL layout.

**Q: What happens when I die?**
A: Game ends, you see final stats, and can click "TRY AGAIN" to start over (keeping prestige).

**Q: Can I lose a business?**
A: Not through gameplay, but some events can steal money. You can always rebuild!

**Q: Is there a maximum to prestige?**
A: No! Unlimited prestige levels. Each one grants +100g and +5 rep to future games.

**Q: Do difficulty changes save?**
A: No, difficulty is chosen fresh each game. It doesn't affect previous saves.

**Q: What's the highest possible score?**
A: Unlimited! Theoretically you could play until day 365+, own 50+ businesses, etc.

---

## 🐛 Troubleshooting

**Game won't load?**

- Check URL is <http://localhost:5174/>
- Try refreshing the page (Ctrl+R or Cmd+R)
- Clear browser cache

**High score not saving?**

- Check localStorage is enabled in browser
- Try incognito/private mode
- Check browser console for errors

**Game feels slow?**

- Close other browser tabs
- Try a different browser
- Check system resources (CPU/RAM)

**Language keeps switching back?**

- Clear browser cookies/cache
- Try private/incognito mode
- Reload the page

**Can't click buttons?**

- Try clicking center of button (not edge)
- Check zoom level is 100%
- Try different browser

---

## 📞 Need Help?

- 📖 Read [GAME_GUIDE.md](GAME_GUIDE.md) for detailed instructions
- 📋 Check [COMPLETION_REPORT.md](COMPLETION_REPORT.md) for technical info
- 🔍 Review [COMPLETION_CHECKLIST.md](COMPLETION_CHECKLIST.md) for features
- 💻 Check browser console (F12) for error messages

---

## 🎉 You're All Set

The game is fully functional and ready to play!

**Quick Recap**:

- ✅ Game running on <http://localhost:5174/>
- ✅ All features implemented and tested
- ✅ Data saves automatically
- ✅ Supports English and Arabic
- ✅ 10 achievements to unlock
- ✅ Prestige system for long-term progression

**Next Step**: Open the game in your browser and start your merchant empire! 🏛️💰

---

**Version**: 1.0 Complete
**Last Updated**: December 2024
**Status**: 🟢 Production Ready
