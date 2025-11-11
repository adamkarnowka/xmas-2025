# 🎅 Losowanie Prezentów / Secret Santa App

Prosta aplikacja do losowania prezentów (Secret Santa) z zasadami wykluczeń i powtarzalnymi losowaniami przy użyciu wartości ziarna.

A simple, client-side Secret Santa name drawing app with exclusion rules and repeatable draws using seed values.

**Language / Język:** Polish / Polski

## Features

- ✅ Support for 1-20 members
- ✅ Exclusion rules (Member X cannot draw Member Y)
- ✅ Personalized links for each member
- ✅ Members can only see their own assignment
- ✅ Repeatable draws using seed values
- ✅ No backend required - runs entirely in the browser
- ✅ Perfect for GitHub Pages hosting

## How It Works

### For Organizers (Admin)

1. Open the admin setup page in your browser
2. Add all participants
3. (Optional) Add exclusion rules for pairs that shouldn't be matched
4. (Optional) Set a specific seed number for reproducible results
5. Click "Perform Draw"
6. Copy and share each member's personalized link
7. Save the seed if you want to reproduce the exact same draw later

### For Members

1. Click on your personalized link provided by the organizer
2. Instantly see who you're buying a gift for
3. Keep it secret!

## GitHub Pages Setup

1. Create a new repository on GitHub
2. Upload all files from this project
3. Go to repository Settings → Pages
4. Select source branch (usually `main`)
5. Click Save
6. Your app will be live at `https://yourusername.github.io/repository-name/`

## Technology Stack

- **HTML/CSS/JavaScript** - Pure vanilla implementation
- **No dependencies** - Works offline after initial load
- **Seeded PRNG** - Mulberry32 algorithm for reproducible randomness
- **Base64 encoding** - State encoded in URL parameters
- **Client-side only** - Complete privacy, no data sent to servers
- **Admin page** - Protected with hashed filename for security

## Security & Privacy

- All processing happens in the browser
- No data is sent to any server
- Each member gets a unique link with their code embedded
- Assignments are encoded in the URL but not easily readable
- Members can only view their own assignment, not others
- No database or backend required

## Algorithm

The app uses a derangement algorithm with constraints:
1. Creates a shuffled list using seeded random numbers
2. Validates that no one draws themselves
3. Validates all exclusion rules are respected
4. Retries up to 1000 times to find a valid matching
5. If impossible, notifies the organizer to adjust rules

## Seed Values

Using the same seed with the same members and rules will always produce the same draw. This is useful for:
- Reproducing results
- Verifying fairness
- Debugging exclusion rules

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Limitations

- Maximum 20 members
- If exclusion rules are too restrictive, no valid matching may exist
- URL length limit (~2000 characters) constrains complexity
- Client-side only means state is not persistent (use seed to reproduce)

## Tips

- Save the seed value if you want to keep the same assignments
- Test your exclusion rules with different seeds if matching fails
- Each member gets their own personalized link - they just click and see their assignment
- Links are unique and secure - members can only see their own person
- You can send links via email, text, or any messaging platform

## License

Free to use and modify for personal and commercial purposes.

---

Made with ❤️ for stress-free Secret Santa draws!

