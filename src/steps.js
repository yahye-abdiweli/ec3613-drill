/* small numbers first: a tiny version of each block, one easy question at a time, and only then the exam line.
   t = the table [heads, rows], a cell {k, v} fills in once question k is right. q = the questions: a number (a, s = slips) or a choice (o, first is right), h = hint, y = what it means. m = what he did next to the exam line */
const STEPS = (() => {
  const M = x => "«" + x + "»", F = x => "‹" + x + "›", c = (k, v) => ({k, v});
  return {
    e1: r => { const [H, L, X, Y] = r.of([[2, 5, 20, 6], [3, 6, 30, 8], [2, 10, 40, 12], [1, 4, 12, 5]]), hi = X / H, lo = X / L; return {
      open: "Two kinds of worker, strong and weak. An employer can't tell them apart, but he can see who has studied.",
      t: [["", "Strong", "Weak"], [["One unit of study costs", H, L], ["Pay without y*", 10, 10], ["Pay with y*", 10 + X, 10 + X], [`Cost of reaching ${Y} units`, c(3, H * Y), c(1, L * Y)]]],
      q: [
        {q: "How much <b>extra</b> pay do you get for reaching y*?", a: X, s: [[10 + X, "That's the whole pay. How much more is it than 10?"]], h: `${10 + X} with it, 10 without it.`, y: "It's the same prize for both kinds of worker."},
        {q: `The employer sets y* at <b>${Y}</b> units. What does that cost a <b>weak</b> worker?`, a: L * Y, s: [[H * Y, "That's the strong worker's cost."]], h: `${Y} units, at ${L} each.`, y: ""},
        {q: "So does a weak worker study?", o: [`No, it costs ${L * Y} to gain ${X}`, `Yes, ${10 + X} is more than 10`, "Yes, because strong workers do"], h: "Compare what it costs with the extra pay.", y: "It costs more than it's worth, so weak workers stay out."},
        {q: `What does ${Y} units cost a <b>strong</b> worker?`, a: H * Y, s: [[L * Y, "That's the weak worker's cost."]], h: `${Y} units, at ${H} each.`, y: `It costs ${H * Y} to gain ${X}, so strong workers study.`},
        {q: "What's the <b>highest</b> y* a strong worker would still go for?", a: hi, s: [[lo, "That's the weak worker's number."]], h: `Each unit costs ${H}. How many units until the cost is ${X}?`, y: "Any higher and strong workers give up too."},
        {q: "What's the <b>lowest</b> y* that keeps weak workers out?", a: lo, s: [[hi, "That's the strong worker's number."]], h: `Each unit costs ${L}. How many units until the cost is ${X}?`, y: "Any lower and weak workers copy the strong ones."}],
      m: [["Strong workers still go for it", `${10 + X} − ${H}y* ≥ 10, so y* ≤ ${hi}`], ["Weak workers stay out", `${10 + X} − ${L}y* ≤ 10, so y* ≥ ${lo}`], [`y* between ${lo} and ${hi} shows who is who`, "Separating equilibrium"]],
      w: ["Why does it work as a signal?", "It costs high types less than low types, so only high types find it worth doing."]}; },
    e2: r => { const [a, b] = r.of([[10, 6], [12, 8], [8, 4], [14, 10]]), m = (a + b) / 2, W = a * a, C = b * b; return {
      open: `Someone has ${W}. Half the time they lose some of it and are left with ${C}. They hate risk, so money feels like its √.`,
      t: [["", "Nothing happens", "They lose it"], [["Money", W, C], ["How it feels", c(0, F(a)), c(1, F(b))]]],
      q: [
        {q: `How does having <b>${W}</b> feel?`, a, s: [[W, "That's the money. How it feels is the √ of that."]], h: `√${W}`, y: "That's utility, not money."},
        {q: `How does having <b>${C}</b> feel?`, a: b, s: [[C, "That's the money. Take the √."]], h: `√${C}`, y: ""},
        {q: "Each one happens half the time. How does the risk feel <b>on average</b>?", a: m, s: [[(W + C) / 2, "That's the average money. Average the two feelings."]], h: `Halfway between ${a} and ${b}.`, y: "That's their expected utility."},
        {q: `What <b>certain</b> amount of money also feels like ${m}?`, a: m * m, s: [[m, "That's the feeling. Which amount has that as its √?"], [(W + C) / 2, "That's the average money. It has to feel the same as the risk."]], h: `√ of what is ${m}? Square it.`, y: `Having ${m * m} for sure feels exactly as good as the risk.`},
        {q: `They have ${W}. What's the <b>most</b> they'd pay to get rid of the risk?`, a: W - m * m, s: [[m * m, "That's what they'd have left after paying."]], h: `Paying it has to leave them with ${m * m}.`, y: "Any more than that and they'd rather take the risk."},
        {q: "What does the insurer pay out <b>on average</b>?", a: (W - C) / 2, s: [[W - C, "That's the whole loss. It only happens half the time."]], h: `The loss is ${W} − ${C} = ${W - C}, half the time.`, y: `They'd pay ${W - m * m} for something worth ${(W - C) / 2} on average.`}],
      m: [["How the risk feels", `E(U) = ½√${W} + ½√${C} = ${m}`], ["The most they'd pay, P", `√(${W} − P) = ${m}, so P = ${W - m * m}`], ["What the insurer pays out", `½ × ${W - C} = ${(W - C) / 2}`]],
      w: ["Why would they pay more than the average payout?", "They're risk averse, so they'll pay extra to avoid the risk."]}; },
    e3: r => { const [a, b] = r.of([[3, 2], [5, 3], [4, 1], [6, 4]]), m = r.of([10, 20]); return {
      open: `Someone has ${m} to spend. Good 1 and good 2 both cost 1.`,
      t: [["", "Good 1", "Good 2"], [["Utility from one", a, b], [`Utility if they spend all ${m} on it`, c(1, a * m), c(0, b * m)]]],
      q: [
        {q: `They spend all ${m} on <b>good 2</b>. How much utility do they get?`, a: b * m, s: [[a * m, "That's good 1."]], h: `${m} units, ${b} each.`, y: ""},
        {q: `They spend all ${m} on <b>good 1</b>. How much utility do they get?`, a: a * m, h: `${m} units, ${a} each.`, y: "So they buy only good 1."},
        {q: "You give them <b>one more pound</b>. How much extra utility do they get?", a, s: [[b, "They'd spend it on good 1."], [1, "That's the pound. What does it buy them?"]], h: "What do they spend it on, and what does one of those give?", y: "That's all λ is: what one more pound is worth."},
        {q: "You <b>make</b> them swap one good 1 for one good 2. How much utility do they lose?", a: a - b, s: [[a, "They lose that, but they get a good 2 back."]], h: `They lose ${a} and get ${b} back.`, y: "That's μ_2: how badly they don't want good 2."},
        {q: "They already buy plenty of good 1. Is the rule “x_1 can't go below 0” getting in their way?", o: ["No, so its μ is 0", "Yes, so its μ is above 0", "Only when the budget is small"], h: "Would they buy less than 0 of it if they could?", y: "A limit that isn't in the way gets a 0."}],
      m: [["What one more pound is worth", `x_1 > 0, so μ_1 = 0, and ${a} − λ = 0 gives λ = ${a}`], ["How much they'd lose with good 2", `${b} − λ + μ_2 = 0, so μ_2 = ${a - b}`], ["They spend everything", `λ > 0, so the budget binds: (${m}, 0)`]],
      w: ["Why does λ > 0 mean they spend everything?", "One more pound is worth something to them, so they wouldn't leave any unspent. The budget binds."]}; },
    e4: r => { const [k, l, H, L] = r.of([[6, 2, 40, 20], [8, 3, 60, 20], [5, 1, 30, 10], [7, 2, 50, 10]]), av = (H + L) / 2; return {
      open: "A landowner hires a farmer. He can see how hard the farmer works. The farmer doesn't mind risk, so he only cares about his average pay.",
      t: [["", "High effort", "Low effort"], [["Effort costs the farmer", k, l], ["Harvest", `${H} or ${L}, half each`, `always ${L}`], ["Average harvest", c(1, av), L], ["Pay", c(0, k), c(3, l)], ["Landowner keeps", c(2, av - k), c(4, L - l)]]],
      q: [
        {q: "The farmer gets 0 if he says no. What's the <b>least</b> average pay he'd accept for <b>high</b> effort?", a: k, s: [[l, "That's low effort."]], h: "It has to cover his effort. Does the landowner need to pay more than that?", y: "There's no √, because he doesn't mind risk."},
        {q: "What's the <b>average</b> harvest with high effort?", a: av, s: [[H, "That only happens half the time."], [H / 2, "You've left out the other half of the time."]], h: `½ × ${H} + ½ × ${L}`, y: "Both halves count, the good year and the bad one."},
        {q: "What does the landowner <b>keep</b> on average with high effort?", a: av - k, h: "Average harvest minus average pay.", y: ""},
        {q: "What's the least pay for <b>low</b> effort?", a: l, s: [[k, "That's high effort."]], h: "What does low effort cost him?", y: ""},
        {q: "What does the landowner keep with low effort?", a: L - l, s: [[L - k, "You used the pay for high effort."], [av - l, "With low effort the harvest is always the low one."]], h: `The harvest is always ${L}.`, y: ""},
        {q: "Which one does he choose?", o: ["High effort, because he keeps more", "Low effort, because he pays less", "High effort, because the farmer prefers it"], h: "Look at the last row of the table.", y: ""}],
      m: [["The farmer has to say yes", `½t_H + ½t_L − ${k} ≥ 0`], ["Pay just enough", `Average pay = ${k}`], ["What he keeps", `${av} − ${k} = ${av - k}, against ${L} − ${l} = ${L - l}`]],
      w: ["Why does the landowner pick high effort?", "He keeps more on average, even after paying the farmer for the harder work."]}; },
    e5: r => { const k = r.of([2, 3, 4]), P = r.of([80, 100, 120]); return {
      open: `An owner can see how hard his manager works. Working hard costs the manager ${k} in feelings. The manager hates risk, so pay feels like its √.`,
      t: [["", "Flat pay", "Risky pay"], [["He's paid", c(1, M(k * k)), `${4 * k * k} or 0, half each`], ["How it feels on average", k, c(2, F(k))], ["What it costs the owner on average", c(1, M(k * k)), c(3, M(2 * k * k))]]],
      q: [
        {q: "He gets 0 if he says no. How good does his pay have to <b>feel</b> for him to work hard?", a: k, h: `It has to make up for the ${k} his effort costs him.`, y: "That's a feeling, so it's utility."},
        {q: `What <b>flat wage</b> feels like ${k}?`, a: k * k, s: [[k, "That's the feeling. Which wage has that as its √?"], [2 * k, "Square it, don't double it."]], h: `√w = ${k}. Square it.`, y: "Now it's money."},
        {q: `Now pay him <b>${4 * k * k}</b> half the time and <b>0</b> the other half. How does that feel on average?`, a: k, s: [[2 * k * k, "That's the average money. Take the √ of each one first."], [2 * k, "That's how the good half feels. The other half feels like 0."]], h: `√${4 * k * k} = ${2 * k}, and √0 = 0. Average those.`, y: "It feels exactly as good as the flat wage."},
        {q: "What does that risky pay <b>cost the owner</b> on average?", a: 2 * k * k, s: [[4 * k * k, "He only pays that half the time."]], h: `Half of ${4 * k * k}.`, y: `It feels the same to the manager but costs ${2 * k * k}, not ${k * k}.`},
        {q: "Which one should the owner offer?", o: ["The flat wage, because it's cheaper", "The risky pay, because it encourages him", "Either, because they feel the same"], h: "The owner can already see the effort, so he doesn't need to encourage it.", y: ""},
        {q: `High effort brings in <b>${P + 20}</b> or <b>${P - 20}</b>, half the time each. What does the owner keep on average with the flat wage?`, a: P - k * k, s: [[P - k, "You took off the feeling. Take off the wage in pounds."], [(P + 20) / 2 - k * k, "You left out the low half of the profit."]], h: `Average the profit first: ${P}. Then take off the wage.`, y: ""}],
      m: [["He has to say yes", `½√w_H + ½√w_L − ${k} ≥ 0`], ["Flat pay is cheapest", `√w = ${k}, so w = ${k * k}`], ["What the owner keeps", `${P} − ${k * k} = ${P - k * k}`]],
      w: ["Why is the best wage flat?", "The manager is risk averse, so he'd need extra pay to take on risk. The owner is risk neutral, so he takes it."]}; },
    e6: r => { const cL = r.i(2, 5), dd = r.i(1, 3), c = cL + dd, uH = c + dd, wl = cL * cL, wh = uH * uH, fl = c * c; return {
      open: `It's the same manager, but now the owner <b>can't see</b> how hard he works. Working hard costs him ${c} and slacking costs him ${cL}. If he slacks, profit is always low.`,
      t: [["", "Works hard", "Slacks"], [["Effort costs him", c, cL], [`Left with, if pay is a flat ${fl}`, {k: 1, v: F(0)}, {k: 2, v: F(dd)}]]],
      q: [
        {q: `The owner offers a flat wage of <b>${fl}</b>. How does that feel?`, a: c, s: [[fl, "That's the money. Take the √."]], h: `√${fl}`, y: ""},
        {q: "He works <b>hard</b>. What is he left with?", a: 0, h: `The pay feels like ${c}, and hard work costs him ${c}.`, y: ""},
        {q: "He <b>slacks</b> and still gets the flat wage. What is he left with?", a: dd, s: [[0, "That's if he works hard."]], h: `The pay still feels like ${c}, but slacking only costs ${cL}.`, y: "So with flat pay he slacks, and nobody can tell."},
        {q: "So what should his pay depend on?", o: ["Profit, because the owner can see it", "Effort, because that's what matters", "Nothing, just pay him more"], h: "What can the owner actually see?", y: "High profit pays w_H and low profit pays w_L."},
        {q: `If he slacks, he always gets the low wage. The owner wants slacking to leave him with <b>0</b>. What does the low wage have to be?`, a: wl, s: [[cL, "That's how it has to feel. Square it to get the wage."]], h: `Slacking costs him ${cL}, so √w_L = ${cL}.`, y: ""},
        {q: `If he works hard, he gets each wage half the time. Together they have to feel like <b>${c}</b> on average, and the low one feels like ${cL}. How does the <b>high</b> one have to feel?`, a: uH, s: [[c, `Then the average would be less than ${c}.`]], h: `Halfway between ${cL} and what is ${c}?`, y: ""},
        {q: "So what is the high wage?", a: wh, s: [[uH, "That's the feeling. Square it."]], h: `${uH} squared.`, y: ""},
        {q: `He now keeps <b>0</b> from working hard, <b>0</b> from slacking and <b>0</b> from saying no. What does the model say he does?`, o: ["Works hard, because a tie goes the owner's way", "Says no, because he gains nothing", "Slacks, because it's easier"], h: "Saying no gives him nothing either. When options tie, the model has him do what the owner wants.", y: "So the owner pays just enough to reach the tie. One extra penny would make him prefer hard work."},
        {q: "What does the owner pay <b>on average</b> when he works hard?", a: (wl + wh) / 2, s: [[wl + wh, "That's both wages added up. He pays each one half the time."]], h: `½ × ${wh} + ½ × ${wl}`, y: `When he could see effort, a flat ${fl} was enough. The extra ${(wl + wh) / 2 - fl} is the risk premium.`}],
      m: [["He has to say yes", `½√w_H + ½√w_L − ${c} ≥ 0`], ["Working has to beat slacking", `½√w_H + ½√w_L − ${c} ≥ √w_L − ${cL}`], ["The two wages", `w_L = ${wl} and w_H = ${wh}`], ["Extra for the risk", `Average wage ${(wl + wh) / 2}, against a flat ${fl}: the risk premium is ${(wl + wh) / 2 - fl}`]],
      w: ["Why does the owner pay more when he can't see effort?", "Pay has to depend on profit, and the manager is risk averse, so he must be paid a risk premium."]}; },
    e7: r => { const a = r.of([2, 4, 6, 8, 10]); return {
      open: `The agent <b>doesn't mind risk</b>, and the principal can't see his effort. Working costs the agent ${a} and slacking costs nothing. He gets a bonus when revenue is high, and 0 when it's low.`,
      t: [["", "Works", "Slacks"], [["Chance of high revenue", "½", "¼"], [`Average bonus, if it's ${2 * a}`, c(0, a), c(1, a / 2)], ["Average bonus, if it's big enough", c(4, 2 * a), a]]],
      q: [
        {q: `The bonus is <b>${2 * a}</b>. What does he get on average if he <b>works</b>?`, a, h: `Half of ${2 * a}.`, y: ""},
        {q: "What does he get on average if he <b>slacks</b>?", a: a / 2, s: [[a, "That's if he works."]], h: `A quarter of ${2 * a}.`, y: `So working only gets him ${a / 2} more.`},
        {q: `Working costs him ${a}. Does he work?`, o: [`No, he'd spend ${a} to gain ${a / 2}`, "Yes, because he gets a bonus", "Yes, because he doesn't mind risk"], h: "Compare what he gains with what it costs.", y: "The bonus is too small."},
        {q: `Working only ever gets him an extra <b>¼</b> of the bonus. How big must the bonus be to cover ${a}?`, a: 4 * a, s: [[2 * a, `A quarter of that is only ${a / 2}.`], [a, "He only gets a quarter of it for working."]], h: `¼ of what is ${a}?`, y: ""},
        {q: `With a bonus of ${4 * a}, what does he get <b>on average</b> when he works?`, a: 2 * a, s: [[4 * a, "He only gets it half the time."]], h: "He gets it half the time.", y: ""},
        {q: `His effort costs ${a}. How much is he left with?`, a, s: [[2 * a, "Take off what his effort costs."]], h: `${2 * a} − ${a}`, y: "That's his rent. He's paid more than his effort costs."},
        {q: "Why can't the principal take that extra back when revenue is low?", o: ["Pay can't go below 0", "The agent hates risk", "He can see the effort"], h: "What would he have to do to the agent's pay?", y: "If he could charge the agent for low revenue, there'd be no rent."}],
      m: [["He has to say yes", `½t_H + ½t_L − ${a} ≥ 0`], ["Working has to beat slacking", `¼(t_H − t_L) ≥ ${a}, so t_H − t_L ≥ ${4 * a}`], ["Pay can't go below 0", `t_L = 0, so t_H = ${4 * a}`], ["His rent", `½ × ${4 * a} − ${a} = ${a}`]],
      w: ["Why is the principal worse off when pay can't go below 0?", "He can't punish low revenue, so he has to reward high revenue more, which leaves the agent a rent."]}; },
    e8: r => { const n = r.i(5, 9), b = n + r.i(2, 5), t = b + 2 * r.i(6, 10), cl = r.i(2, n - 2), ch = cl + 2 * r.i(3, 5), g = b - n, p = t - g; return {
      open: "A shop sells a basic and a top version. Experts care about quality. Novices don't much. The shop can't tell who is who.",
      t: [["", "Basic", "Top"], [["Worth to an expert", b, t], ["Worth to a novice", n, "not much more"], ["Costs the shop", cl, ch], ["Price", c(0, n), c(2, p)], ["Expert is left with", c(1, g), c(2, g)]]],
      q: [
        {q: "Novices should buy basic. What's the <b>most</b> the shop can charge for it?", a: n, s: [[b, "That's what it's worth to an expert. Novices wouldn't buy it."]], h: "What is basic worth to a novice?", y: ""},
        {q: `An <b>expert</b> buys basic for ${n}. How much is he left with?`, a: g, s: [[t - n, `${t} is what top is worth to him. He's buying basic.`]], h: "What basic is worth to him, minus the price.", y: "He can always do this. It's his fallback."},
        {q: "What's the most the shop can charge for <b>top</b>, so that he still picks it?", a: p, s: [[t, "Then top leaves him with 0, and basic is better."], [t - n, "That's top minus the price of basic. Top has to leave him what basic does."]], h: `Top has to leave him with ${g} as well.`, y: `${t} − ${p} = ${g}, the same as basic.`},
        {q: `What would he do if the shop charged the full <b>${t}</b> for top?`, o: [`Buy basic, because ${g} is better than 0`, "Buy top, because it's worth more", "Buy nothing"], h: "Work out what he's left with each way.", y: `That's why he has to keep ${g}. It's his information rent.`},
        {q: "Half the customers are experts. What does the shop make per customer on <b>average</b>?", a: (p - ch + n - cl) / 2, s: [[(p - ch + n) / 2, "You forgot what basic costs to make."], [(p + n) / 2, "Take off what each version costs to make."], [p - ch + n - cl, "That's one of each added up. Average them."]], h: `Top makes ${p} − ${ch}. Basic makes ${n} − ${cl}. Average the two.`, y: ""}],
      m: [["Novices will just about buy basic", `P_L = ${n}`], ["Top has to be as good for an expert as basic", `${t} − P_H ≥ ${b} − P_L`], ["Charge the most you can", `P_H = ${p}`], ["What the expert keeps", `Information rent = ${t} − ${p} = ${g}`]],
      w: ["Why can't the shop charge experts the full amount?", "They would buy L instead, which would leave them some surplus. That surplus is their information rent."]}; },
    e9: r => { const [l, h] = r.of([[4, 6], [6, 8], [6, 10], [8, 12]]), d = h - l, q0 = l / 2, q1 = q0 - 1, best = (l - d) / 2; return {
      open: `The shop now chooses how <b>good</b> the basic version is. Quality q costs q² to make. Ordinary customers pay ${l} for each bit of quality. Keen ones would pay ${h}.`,
      t: [["Basic version", `Quality ${q0}`, `Quality ${q1}`], [["Worth to an ordinary customer, so the price", c(0, l * q0), l * q1], ["Worth to a keen customer", c(1, h * q0), h * q1], ["Keen customer is left with", c(2, d * q0), c(3, d * q1)], ["Profit on an ordinary customer", l * q0 - q0 * q0, l * q1 - q1 * q1]]],
      q: [
        {q: `Basic has quality <b>${q0}</b>. What's it worth to an <b>ordinary</b> customer?`, a: l * q0, s: [[h * q0, "That's the keen customer."]], h: `${q0} bits of quality, ${l} each.`, y: "So that's the price of basic."},
        {q: "What is that same basic version worth to a <b>keen</b> customer?", a: h * q0, s: [[l * q0, "That's the ordinary customer."]], h: `${q0} bits of quality, ${h} each.`, y: ""},
        {q: `A keen customer buys basic for ${l * q0}. How much are they left with?`, a: d * q0, h: `${h * q0} − ${l * q0}`, y: "The top version has to leave them at least that much. It's their rent."},
        {q: `The shop makes basic <b>worse</b>, with quality ${q1}, and charges ${l * q1}. What is a keen customer left with now?`, a: d * q1, s: [[h * q1, "That's what it's worth to them. Take off the price."]], h: `It's worth ${h * q1} to them, and they pay ${l * q1}.`, y: "Basic is less tempting now."},
        {q: "So how much <b>more</b> can the shop charge keen customers for the top version?", a: d, s: [[d * q1, "That's the rent they still get. How much did it fall?"]], h: `Their rent fell from ${d * q0} to ${d * q1}.`, y: ""},
        {q: `Profit on an ordinary customer fell from ${l * q0 - q0 * q0} to ${l * q1 - q1 * q1}. With one of each customer, was it worth it?`, o: [`Yes, it lost 1 and gained ${d}`, "No, it earned less from ordinary customers", "It made no difference"], h: `It lost 1 on the ordinary customer. What did it gain on the keen one?`, y: "That's why the basic version is made worse on purpose."}],
      m: [["Keen customers have to prefer top", `${h}q_H − t_H ≥ ${h}q_L − t_L`], ["Their rent", `${d === 1 ? "" : d}q_L, so a smaller q_L means less rent`], ["Best basic quality, with half of each", `${l} − 2q_L − ${d} = 0, so q_L = ${best}`], ["Top quality stays the same", `${h} − 2q_H = 0, so q_H = ${h / 2}`]],
      w: ["Why make the basic version worse on purpose?", "It lowers the rent high types keep, because the low package becomes less tempting to them."]}; }
  };
})();
if (typeof module !== "undefined") module.exports = {STEPS};
