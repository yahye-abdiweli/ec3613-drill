/* how each block is taught. i = the idea, r = the stages [name, how many lines], s = one per line {h: hint, g: the line in general, n: extra working in numbers, p: slide page}, t = one change [question, options (first is right), why] */
const STORY = {
  e8: {src: "Lecture8.pdf",
    i: ["A shop sells two versions of something, a basic one (L) and a top one (H). Experts care about quality and would pay far more for H. Novices would only pay a bit more. The seller knows both groups exist, but he can't tell who is who.", "If he charges each group the most they'd pay, experts notice that the basic one is a bargain for them, so they buy that. He has to make H cheap enough that experts choose it themselves. That discount is what not knowing costs him."],
    r: [["If he could tell", 1], ["What could go wrong", 1], ["Set the prices", 2], ["Count it up", 2], ["Explain it", 1]],
    s: () => [
      {h: "He can see who's an expert, so he doesn't need a discount. What's the most an expert would pay for H?", g: "P_H = the most experts would pay for H", p: 31},
      {h: "Write what an expert keeps from buying H: what it's worth to them, minus the price. Do the same for buying L. Which one has to be at least as big?", g: "(H is worth to an expert) − P_H ≥ (L is worth to an expert) − P_L", p: 38},
      {h: "Novices aren't tempted by H, because it's priced well above what it's worth to them. So what's the most he can charge them for L?", g: "PC(N) binds: (L is worth to a novice) − P_L = 0", p: 41},
      {h: "Start with what an expert would keep by buying L at the price you just found. H has to leave them the same amount.", g: "IC(E) binds: P_H = (H is worth to an expert) − (what they'd keep from L)", p: 42},
      {h: "What H is worth to an expert, minus the price you just found.", g: "Information rent = (H is worth to an expert) − P_H", p: 44},
      {h: "Work out price minus cost for each version. Then average them, because half the customers buy each one.", g: "c(P_H − cost of H) + (1 − c)(P_L − cost of L), where c is the share of experts", p: 45},
      {h: "Suppose experts kept nothing from H. What would they buy instead?", g: "", p: 44}],
    t: ["It now costs the monopolist <b>2 more to make H</b>. He still sells both. What happens to P_H?", ["It stays the same", "It goes up by 2", "It goes up by 1", "It goes down by 2"], "P_H comes from what H is worth to experts and what they'd keep from L. The cost of making H isn't in either one. He just makes 2 less on every H he sells."]},
  e9: {src: "Lecture9.pdf",
    i: ["It's the same problem as E8. The seller can't tell keen customers from ordinary ones, and keen customers are tempted by the basic version. But now he also decides how good each version is.", "So he can make the basic one worse on purpose. He earns a bit less from ordinary customers, but keen customers stop being tempted, so he can charge them more for the top one. Think of a free app with annoying limits. The limits are there to make keen users pay."],
    r: [["If he could tell", 2], ["What could go wrong", 1], ["Choose the qualities", 2], ["Set the price", 1], ["Explain it", 1]],
    s: v => { const N = x => String(Math.round(x * 1000) / 1000), d = v.h - v.l, k = d === 1 ? "" : N(d); return [
      {h: `One more bit of quality is worth ${v.l} to a low type. What does it cost to make? Take the slope of q². Quality is right when the two are equal.`, g: "(what one more q is worth to low types) − 2q = 0", n: `Profit from a low type is ${v.l}q − q². Its slope is ${v.l} − 2q.`, p: 28},
      {h: "He can see they're a low type, so he charges all that this quality is worth to them.", g: "PCL binds: t_L = (low type's number) × q_L", p: 27},
      {h: "Write what a high type keeps from their own package, then what they'd keep from the low one. It's the same person both times, so use the same number in front of q.", g: "(high type's number)q_H − t_H ≥ (high type's number)q_L − t_L", p: 31},
      {h: `Start from the first line. Now each extra bit of q_L also gives high types ${N(d)} more rent, so take that off as well.`, g: "(low type's number) − 2q_L − (high number − low number) = 0", n: `Put both prices into profit: ½(${v.l}q_L − q_L²) + ½(${v.h}q_H − ${k}q_L − q_H²). Then take the slope for q_L.`, p: 39},
      {h: "Is anyone tempted to pretend to be a high type? If not, there's no reason to change the top quality.", g: "(high type's number) − 2q_H = 0", p: 39},
      {h: "What the top one is worth to a high type, minus their rent. The rent is what they'd keep from the low package.", g: "t_H = (high number × q_H) − (high number − low number) × q_L", p: 38},
      {h: "Suppose the low package were better. What would high types be tempted to do?", g: "", p: 40}]; },
    t: ["Quality now costs <b>2q²</b> to make instead of q². What happens to q_H?", ["It halves", "It doubles", "It stays the same", "It goes down by 2"], "The slope of 2q² is 4q, so the line becomes (high number) − 4q_H = 0. That gives half of what it was before."]}
};
if (typeof module !== "undefined") module.exports = {STORY};
