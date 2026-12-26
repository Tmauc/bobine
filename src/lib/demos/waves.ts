/** Peak envelopes measured on the site's own CC0 sounds, one base 36 digit per peak. */
const measured = {
  drums: {
    rate: 30,
    peaks:
      "xlfeqd999p876pfa86xjffshdb8s98756533zlfeqd998xmhfxsjebxjiesgcc9sa9856533zmfeqd9a9q977pea" +
      "86xjgfshcc7ra8756533zmfeqd999xmifxsjebxjiergcc9sa98565333323221111111110100000000",
  },
  forest: {
    rate: 20,
    peaks:
      "246ecbiifihkiijgefdffcdbcgbebbaaddccgfijolgfihijusilxtjnejhlneckebdeaadbdggdecbcacdbbdes" +
      "sefmlfbdne9hhhlhgdefedhfcekie9ehigdbgddcaihgfgiffmmzklitgjihcagaiflklmkkkiggfhehjhdddffb" +
      "ddcacdaabcefftpfaha56732",
  },
  impact: {
    rate: 30,
    peaks: "ryzxuolegfc9dc8789757754543444334332332222122211211111011100000",
  },
  whoosh: {
    rate: 30,
    peaks:
      "hmlswvuvytqtrnojddab885666779bcfflnptvtxtvrqmkjheda8776656779cdfikpprrwzutqsoonhffb87754" +
      "34444332",
  },
  wind: {
    rate: 20,
    peaks:
      "lmstkwonnoppkmkjqpqhlkmkkkqwrkmiqklmgmljhjmtompknomllsomzmgmgmzmnsllmpnkolltnjjjmlnmklnq" +
      "mjqvrkilllkjoqpjjmkoponnovmqtmm",
  },
} as const;
export type WaveName = keyof typeof measured | "voice" | "tone";

/** The drum loop hits every 0.6 s, with extra hits between some of them. */
export const beat = 0.6;

/** No voice recording is published, so speech is a drawn envelope: syllables grouped into sentences. */
function speech(time: number) {
  const sentence = Math.sin(time * 1.9 + 0.6) > -0.72 ? 1 : 0.06;
  const syllable = Math.abs(Math.sin(time * 13.1) * Math.cos(time * 4.3 + 1));
  return sentence * (0.16 + 0.84 * syllable ** 0.7);
}

export function peak(name: WaveName, time: number) {
  if (name === "voice") return speech(time);
  if (name === "tone") return 0.62 + 0.2 * Math.sin(time * 2.4) + 0.1 * Math.sin(time * 41);
  const { rate, peaks } = measured[name];
  const position = Math.floor(Math.max(0, time) * rate);
  if (name === "impact" || name === "whoosh") return parseInt(peaks[position] ?? "0", 36) / 35;
  return parseInt(peaks[position % peaks.length] ?? "0", 36) / 35;
}
