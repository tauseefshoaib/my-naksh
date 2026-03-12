# MyNaksh Frontend Assessment

Screen recording link - https://drive.google.com/file/d/1HoNejXGP9VKIcgC7bxIk_nTb1iGjeieN/view?usp=sharing

Interactive React Native chat prototype for the MyNaksh astrology session flow, built with Expo, Expo Router, React Native Gesture Handler, and Reanimated on the new architecture stack.

## Run the app

```bash
npm install
npm run start
```

Then open the simulator/device from the Expo prompt:

- `a` for Android
- `i` for iOS
- `w` for web

## What’s implemented

- Swipe-to-reply with `Gesture.Pan`, a reply affordance, spring-back animation, and a composer reply preview.
- Long-press emoji reactions with an animated horizontal reaction bar.
- AI message like/dislike controls with animated dislike-reason chips.
- End-chat flow with a full-screen frosted overlay, animated 5-star rating, and confirmation `Alert`.

## Folder structure

```text
app/
  _layout.tsx
  index.tsx
features/
  chat/
    components/
    data/
    types/
    utils/
```

## Reanimated 3+ usage

- Shared values drive swipe translation per message bubble so the gesture stays responsive.
- Gesture callbacks run as worklets on the UI thread, and only committed actions use `runOnJS`.
- Layout animations (`LinearTransition`, `FadeIn`, `FadeOut`) are used for reaction bars, feedback chips, reply previews, and the rating overlay.

## Gesture handling approach

- `react-native-gesture-handler` powers the swipe-to-reply interaction using `Gesture.Pan`.
- The gesture clamps right-swipe distance, reveals a reply icon progressively, then springs the bubble back on release.
- Long press also uses RNGH so it coordinates cleanly with message swipe and list scrolling.

## State management choice

This prototype uses local screen state with `useState`. The chat interaction state is tightly scoped to one screen, so adding Redux or Zustand would increase setup without improving clarity for this assessment. If this expanded into a real inbox/session system, I’d move message/session state into Zustand or a server-state layer and keep gesture/UI state local.

## Notes

- The overlay uses a frosted fallback instead of true native blur because `expo-blur` is not installed in this repository.
- The composer is intentionally non-sending; the focus here is the interaction model, animation behavior, and state transitions.
