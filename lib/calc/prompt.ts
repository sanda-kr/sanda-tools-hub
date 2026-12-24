// Reading units and clock adapted from SANDA CuePrompt a5f6e71.
export const clock = (seconds: number) => {
  const t = Math.ceil(Math.max(0, seconds));
  return [Math.floor(t / 60), t % 60].map((n) => String(n).padStart(2, "0")).join(":");
};
// A reading unit is one alphabetic word, number, Hangul syllable, Han
// character or kana beat. Small glides attach to the preceding kana.
export function units(text: string) {
  return (
    text
      .normalize("NFC")
      .match(
        /[\p{Script=Hiragana}\p{Script=Katakana}][ゃゅょャュョぁぃぅぇぉァィゥェォ]?|[\p{Script=Hangul}\p{Script=Han}ー々]|[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{N}]+(?:[’'-][\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{N}]+)*/gu,
      )?.length ?? 0
  );
}

export function readSeconds(count: number, wpm: number) {
  return wpm > 0 ? (60 * count) / wpm : 0;
}
