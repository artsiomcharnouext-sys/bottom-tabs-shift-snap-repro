# bottom-tabs `shift` animation snaps on nested navigate

Minimal repro for a `@react-navigation/bottom-tabs` bug. It uses React Navigation only.

Issue: https://github.com/react-navigation/react-navigation/issues/13355

With `animation: 'shift'`, navigating to a screen inside a tab that has already been visited breaks the transition:

```ts
navigation.navigate('Second', { screen: 'Inner', params: { x: 1 } });
```

The previous tab disappears instantly instead of sliding out, and the new tab's slide starts over. A plain `navigate('Second')` and the first visit to the tab are fine.

## Demo
https://github.com/user-attachments/assets/c981df72-f900-4de3-bc13-8f19a9a9f2af

## Run it

```bash
npm install
npx expo start
```

1. Tap **plain**, then **back**. Second has now been visited.
2. Tap **nested**. First vanishes instantly and Second's slide starts over.
3. Tap **plain** instead and you get one smooth slide.

The whole repro is in [`App.tsx`](App.tsx).

## Versions

| package | version |
| --- | --- |
| @react-navigation/bottom-tabs | 7.22.0 |
| @react-navigation/native | 7.5.2 |
| @react-navigation/stack | 7.12.2 |
| react-native-screens | 4.30.1 |
| react-native-safe-area-context | 5.11.1 |
| react-native | 0.88.1 |
| expo | 58.1.0 |
