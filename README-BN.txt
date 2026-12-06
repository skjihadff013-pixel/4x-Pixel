4X PIXEL ARENA — Android project source
====================================

এই ZIP-এ ২০টি mini-game mode, premium dark gaming UI এবং Android APK build workflow আছে।

সহজ APK build (ফোন থেকেই):
1. ZIP extract করো।
2. GitHub-এ একটি নতুন repository তৈরি করো (Public বা Private)।
3. ZIP-এর ভেতরের সব ফাইল repository-তে upload করো; .github ফোল্ডারটিও upload করতে হবে।
4. GitHub repository > Actions > "Build 4X PIXEL ARENA APK" workflow খুলে "Run workflow" চাপো।
5. Build শেষ হলে নিচের Artifacts থেকে "4X-PIXEL-ARENA-APK" ZIP download করো।
6. ZIP extract করে app-debug.apk ইনস্টল করো।

গুরুত্বপূর্ণ:
- APK build করতে GitHub Actions-এর free usage limit প্রযোজ্য; এটি অফুরন্ত বা নিশ্চিত বিনামূল্যের সেবা নয়।
- Banner ad এখন placeholder মাত্র। বাস্তব AdMob/অন্যান্য ad network যুক্ত করতে হলে তাদের অনুমোদন, SDK এবং ad unit ID লাগবে।
- Rewarded ad-ও এখন যুক্ত করা হয়নি; প্রকৃত rewarded ads SDK দিয়ে আলাদাভাবে integrate করতে হবে।
- গেমগুলো casual demo/minigame implementation; কিছু গেমের mechanics পুনর্ব্যবহৃত হয়েছে। 
- APK debug build; Play Store release-এর জন্য আলাদা signed release build প্রয়োজন।
