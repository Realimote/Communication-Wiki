"use strict";

globalThis.SignalModel = (() => {
  const names = Object.freeze({ 2: "BPSK", 4: "QPSK", 8: "8PSK" });
  const fullTurn = 2 * Math.PI;

  function randomStream(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let mixed = Math.imul(state ^ (state >>> 15), state | 1);
      mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
      return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
  }

  function unitPoint(angle) {
    return { i: Math.cos(angle), q: Math.sin(angle) };
  }

  function rotate(point, direction) {
    return {
      i: point.i * direction.i - point.q * direction.q,
      q: point.i * direction.q + point.q * direction.i
    };
  }

  function simulate({ order, snrDb, phaseDegrees, size, seed, noiseEnabled, calibration = "standard" }) {
    const random = randomStream(seed);
    const rotation = unitPoint(phaseDegrees * Math.PI / 180);
    const alphabet = Array.from({ length: order }, (_, index) => unitPoint(fullTurn * index / order));
    const ideal = alphabet.map(point => rotate(point, rotation));
    let variance = 0;
    if (noiseEnabled) {
      const inverseSnr = 10 ** (-snrDb / 10);
      if (calibration === "unscaled") variance = 1;
      else if (calibration === "double") variance = inverseSnr;
      else variance = inverseSnr / 2;
    }
    const sigma = Math.sqrt(variance);
    const received = [];
    let energyI = 0;
    let energyQ = 0;

    for (let index = 0; index < size; index++) {
      const symbol = ideal[Math.floor(random() * order)];
      // Box–Muller produces two independent normals from two independent uniforms.
      const radius = sigma * Math.sqrt(-2 * Math.log(1 - random()));
      const direction = unitPoint(fullTurn * random());
      const noise = rotate({ i: radius * direction.i, q: radius * direction.q }, rotation);
      received.push({ i: symbol.i + noise.i, q: symbol.q + noise.q });
      energyI += noise.i * noise.i;
      energyQ += noise.q * noise.q;
    }

    const totalNoise = energyI + energyQ;
    return {
      ideal,
      received,
      variance,
      powerI: energyI / size,
      powerQ: energyQ / size,
      theoreticalSnr: variance > 0 ? -10 * Math.log10(2 * variance) : Infinity,
      measuredSnr: totalNoise > 0 ? 10 * Math.log10(size / totalNoise) : Infinity
    };
  }

  function grayLabel(index, order) {
    return (index ^ (index >>> 1)).toString(2).padStart(Math.log2(order), "0");
  }

  function phaseFeature(samples, harmonic) {
    const directions = samples.map(sample => unitPoint(harmonic * Math.atan2(sample.q, sample.i)));
    const sum = directions.reduce((total, point) => {
      total.i += point.i;
      total.q += point.q;
      return total;
    }, { i: 0, q: 0 });
    const mean = { i: sum.i / samples.length, q: sum.q / samples.length };
    return { directions, mean, magnitude: Math.min(1, Math.hypot(mean.i, mean.q)) };
  }

  return Object.freeze({ names, fullTurn, simulate, grayLabel, phaseFeature });
})();
