const HEIGHT = 200;
const WEIGHT = 44;
const GAP = 22;
const ARCH = 70;
const BOWL = 39;
const OVERSHOOT = 3;
const TERMINAL = 16;

const EDGE = WEIGHT / 2;
const FOOT = HEIGHT - EDGE;

type Letter = { width: number; path: (x: number) => string };

const R: Letter = {
  width: 116,
  path: x => `M${x + EDGE} ${HEIGHT}V${EDGE + ARCH}A${ARCH} ${ARCH} 0 0 1 ${x + EDGE + ARCH} ${EDGE}H${x + 116}`,
};

const U: Letter = {
  width: 2 * ARCH + WEIGHT,
  path: x => {
    const turn = FOOT - ARCH + OVERSHOOT;
    return `M${x + EDGE} 0V${turn}A${ARCH} ${ARCH} 0 0 0 ${x + EDGE + 2 * ARCH} ${turn}V0`;
  },
};

const S: Letter = {
  width: 176,
  path: x => {
    const left = x + EDGE + BOWL;
    const right = x + 176 - EDGE - BOWL;
    const bowl = `${BOWL} ${BOWL}`;
    return `M${x + 176 - TERMINAL} ${EDGE}H${left}A${bowl} 0 0 0 ${left} ${HEIGHT / 2}H${right}A${bowl} 0 0 1 ${right} ${FOOT}H${x + TERMINAL}`;
  },
};

function setLetters(letters: Letter[]): { width: number; paths: string[] } {
  let x = 0;
  const paths = letters.map(letter => {
    const path = letter.path(x);
    x += letter.width + GAP;
    return path;
  });
  return { width: x - GAP, paths };
}

const { width, paths } = setLetters([R, U, S, U]);

export const WORDMARK = { width, height: HEIGHT + OVERSHOOT, weight: WEIGHT, path: paths.join('') };
