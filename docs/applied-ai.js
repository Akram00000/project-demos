export const appliedAi = [
  {
    id: "football-player-reid",
    title: "Football Player Re-Identification",
    kind: "Pipeline replay",
    summary: "See how the pipeline reconnects two tracker IDs after a player leaves the frame and returns.",
    exercise: "Inspect the identity assignments",
    note: "The rows and clip come from the CPU demo in the repository. The pitch and players are generated.",
    label: "Identity to inspect",
    choices: ["Player who briefly disappears", "Player tracked throughout"],
    repo: "football-player-reid",
    media: {
      title: "Annotated CPU demo",
      description: "Pausing the clip before and after the gap shows that the first player keeps the same assigned identity.",
      video: "./reid.mp4",
      muted: true,
    },
    run(index) {
      return index === 0
        ? ["Identity 1", ["Tracker IDs", "1 and 7"], ["Visible frames", "0–51 and 66–119"], ["Result", "Both fragments share the same identity."]]
        : ["Identity 2", ["Tracker ID", "2"], ["Visible frames", "0–119"], ["Result", "The other player keeps a separate identity."]];
    },
  },
  {
    id: "monad-nlp",
    title: "Monad Sentiment Analysis & Translation",
    kind: "Illustrative walkthrough",
    summary: "Review sentiment and translation examples for comments that switch between Algerian Darija and French.",
    exercise: "Review a sample comment",
    note: "The comments and expected outputs are hand-written. This walkthrough uses no internship data or model endpoint.",
    label: "Comment",
    choices: ["Helpful service", "Connectivity complaint", "Mixed experience"],
    run(index) {
      const examples = [
        ["Positive", "يعطيكم الصحة، le service كان سريع.", "Thanks, the service was fast.", "The thank-you and the reference to speed both support a positive label."],
        ["Negative", "النت تقطع كل ليلة، c’est pénible.", "The internet cuts out every night. It’s frustrating.", "Frustration is expressed in French and explained in Darija."],
        ["Mixed", "السعر مليح بصح le support ما جاوبنيش.", "The price is good, but support didn’t answer me.", "The remark praises pricing and criticizes support."],
      ];
      const [heading, input, translation, reason] = examples[index];
      return [heading, ["Comment", input], ["Example translation", translation], ["Evaluation note", reason]];
    },
  },
  {
    id: "forsa-rag",
    title: "Smart Offer Finder",
    kind: "Synthetic retrieval demo",
    summary: "Ask a telecom support question and see which example policy card supplies the answer.",
    exercise: "Find a support answer",
    note: "The demo ranks invented policy snippets by keyword overlap and returns a cited excerpt. No telecom documents are used.",
    label: "Support question",
    choices: ["How do I pause an offer?", "What documents are needed for activation?", "How can I contact support after hours?"],
    repo: "Forsa-chatbot",
    run(index) {
      const queries = [["pause", "suspend", "offer"], ["activation", "documents"], ["support", "hours"]];
      const snippets = [
        ["EX-01 · Offer suspension", ["pause", "offer"], "Request a temporary suspension from the account panel. Confirm the intended start date."],
        ["EX-02 · Activation checklist", ["activation", "documents"], "Bring proof of identity and a completed fictional activation form."],
        ["EX-03 · Support hours", ["support", "hours"], "Open a ticket after hours. A callback is scheduled the following business day."],
      ];
      const ranked = snippets.map(([title, words, excerpt]) => ({
        title, excerpt, score: queries[index].filter((word) => words.includes(word)).length,
      })).sort((a, b) => b.score - a.score);
      const { title, excerpt, score } = ranked[0];
      return ["Top policy match", ["Answer excerpt", excerpt], ["Citation", title], ["Matching terms", String(score)]];
    },
  },
  {
    id: "fireguard",
    title: "FireGuard / Al-Assas",
    kind: "Synthetic sensor demo",
    summary: "Compare how gas, weather, and camera inputs change a mock incident alert.",
    exercise: "Simulate a combination of signals",
    note: "The browser uses a simplified weighted rule with fictional readings. The original platform also uses ONNX models.",
    label: "Sensor scenario",
    choices: ["Normal conditions", "High gas and dry weather", "Gas and camera smoke signal"],
    repo: "l3assas",
    run(index) {
      const [gas, weather, camera] = [[.14, .29, .02], [.82, .89, .06], [.91, .78, .97]][index];
      const score = Math.round(100 * (.4 * gas + .2 * weather + .4 * camera));
      const status = score >= 75 ? "Fire alert" : score >= 45 ? "Warning" : "Safe";
      return [status, ["Gas · weather · camera", [gas, weather, camera].map((n) => n.toFixed(2)).join(" · ")], ["Sample risk", `${score} / 100`]];
    },
  },
  {
    id: "islamic-rag",
    title: "Islamic Jurisprudence RAG",
    kind: "Illustrative retrieval demo",
    summary: "Inspect linked sources and see how a grounding check handles weak or missing evidence.",
    exercise: "Review a grounding decision",
    note: "Fictional identifiers and generic scenarios illustrate the retrieval and verification stages. No religious rulings are generated.",
    label: "Evidence available",
    choices: ["Question with linked sources", "Related snippet without a source", "No matching evidence"],
    repo: "islamic_rag",
    run(index) {
      const examples = [
        ["Evidence accepted", "Linked FAQ-03 and Source-07", "A response could proceed with both citation IDs."],
        ["Evidence needs review", "One related excerpt, no linked primary source", "Send to the reviewer for source confirmation."],
        ["Abstain", "No matching excerpts above the sample threshold", "Ask the user to clarify the question."],
      ];
      const [heading, source, action] = examples[index];
      return [heading, ["Retrieved evidence", source], ["Verification outcome", action]];
    },
  },
  {
    id: "mobilis-zoning",
    title: "Mobilis Smart Zoning",
    kind: "Synthetic optimization demo",
    summary: "Explore how a simple boundary transfer balances route workloads in two service zones.",
    exercise: "Balance a fictional service map",
    note: "The workload units and boundary sites are synthetic. This exercise chooses the eligible move that most reduces the workload gap.",
    label: "Workload scenario",
    choices: ["Heavier west zone", "Heavier east zone", "Balanced zones"],
    repo: "mobilis_backend",
    run(index) {
      const [west, east] = [[55, 23], [19, 45], [36, 34]][index];
      const delta = west - east;
      const sites = delta >= 0 ? [["West boundary A", 11], ["West boundary B", 15]] : [["East boundary C", -10], ["East boundary D", -14]];
      const [name, units] = [["Keep current zones", 0], ...sites].sort((a, b) =>
        Math.abs(delta - 2 * a[1]) - Math.abs(delta - 2 * b[1]))[0];
      return [name, ["Before", `West ${west}, east ${east}`], ["After", `West ${west - units}, east ${east + units}`], ["Remaining workload gap", String(Math.abs(delta - 2 * units))]];
    },
  },
  {
    id: "university-specialty",
    title: "University Specialty Recommendation",
    kind: "Interactive sample and original interface",
    summary: "Compare sample recommendations for students with different subject strengths.",
    exercise: "Match a sample profile",
    note: "The sample uses distance from fictional reference profiles. Open the original interface to explore the project’s DBSCAN-based workflow.",
    label: "Student marks",
    choices: ["Mathematics 17, biology 11, languages 12", "Mathematics 12, biology 16, languages 11", "Mathematics 10, biology 12, languages 18"],
    live: { label: "Open original recommendation interface", url: "https://dm-interface.vercel.app/" },
    run(index) {
      const marks = [[17, 11, 12], [12, 16, 11], [10, 12, 18]][index];
      const reference = [["Computer Science", [17, 11, 12]], ["Biological Sciences", [12, 17, 11]], ["Languages", [10, 11, 17]]];
      const ranked = reference.map(([name, values]) => ({
        name, distance: Math.hypot(...values.map((value, i) => value - marks[i])),
      })).sort((a, b) => a.distance - b.distance);
      return [ranked[0].name, ["Ranked sample specialties", ranked.map(({ name, distance }, i) => `${i + 1}. ${name} · distance ${distance.toFixed(1)}`).join("\n")]];
    },
  },
];
