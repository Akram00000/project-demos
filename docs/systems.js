export const systems = [
  {
    id: "timetable",
    title: "Timetable Optimization",
    kind: "Synthetic scheduling demo",
    summary: "Resolve an overlapping lecturer, group, or room in a small university timetable.",
    exercise: "Find a valid booking",
    note: "This sample tests slots against hard conflicts. The full research project compared nine search methods.",
    label: "Incoming session",
    choices: ["Databases · Group A · Room 2", "Networks · Group B · Room 1", "Compilers · Group C · Room 3"],
    run(index) {
      const slots = ["09:00", "10:00", "11:00"];
      const booked = [
        ["09:00", "Dr. Noor", "A", "1"],
        ["10:00", "Dr. Lina", "B", "2"],
        ["11:00", "Dr. Noor", "C", "1"],
      ];
      const request = [["Dr. Noor", "A", "2"], ["Dr. Lina", "B", "1"], ["Dr. Sam", "C", "3"]][index];
      const conflicts = slots.map((slot) => {
        const booking = booked.find(([time]) => time === slot);
        const reasons = ["lecturer", "group", "room"].filter((_, i) => booking[i + 1] === request[i]);
        return [slot, reasons.length ? reasons.join(", ") : "available"];
      });
      const next = conflicts.find(([, reason]) => reason === "available");
      return [next ? `Booked at ${next[0]}` : "No legal slot", ...conflicts];
    },
  },
  {
    id: "asset-registry",
    title: "Digital Asset Registry",
    kind: "Synthetic ledger demo",
    summary: "Walk through registering an asset, granting access, or transferring ownership.",
    exercise: "Inspect an asset operation",
    note: "The browser builds a sample event receipt. It requires no wallet, balance, blockchain connection, or signature.",
    label: "Operation",
    choices: ["Register a dataset", "Grant 48-hour access", "Transfer ownership"],
    repo: "Digital-Asset-Registry-",
    run(index) {
      const receipts = [
        ["Asset registered", "Demo owner A", "Registration recorded for sample dataset #17."],
        ["Access granted", "Demo owner A", "Viewer B can access the asset for 48 hours."],
        ["Ownership transferred", "Demo owner C", "The ownership event records both owner A and owner C."],
      ];
      const [heading, owner, event] = receipts[index];
      return [heading, ["Asset", "Sample dataset #17"], ["Current owner", owner], ["Audit event", event]];
    },
  },
  {
    id: "studyflow",
    title: "StudyFlow",
    kind: "Prototype walkthrough",
    summary: "Explore the task, focus, and accessibility flows from the student productivity prototype.",
    exercise: "Choose a prototype flow",
    note: "The controls explain the UX decisions. The screenshots are from the original prototype.",
    label: "User goal",
    choices: ["Pick today’s tasks", "Start a focus session", "Adjust accessibility settings"],
    media: {
      title: "Original prototype screens",
      description: "Dashboard, focused work, and accessibility controls from the StudyFlow design.",
      images: [
        ["./studyflow-dashboard.webp", "StudyFlow dashboard with top tasks and activity shortcuts"],
        ["./studyflow-focus.webp", "StudyFlow focus session with a visible countdown timer"],
        ["./studyflow-accessibility.webp", "StudyFlow accessibility center and display preferences"],
      ],
    },
    run(index) {
      const flows = [
        ["Plan the current day", "Dashboard → Top 3 Tasks → Add an activity", "Keeps a small set of priorities in view."],
        ["Begin uninterrupted work", "Dashboard → Deep Focus → Start session", "Shows a clear countdown and provides pause controls."],
        ["Tune the interface", "Settings → Accessibility Center → Choose a display preference", "Lets students adapt the interface to how they read and work."],
      ];
      const [heading, steps, reason] = flows[index];
      return [heading, ["Prototype flow", steps], ["Design intent", reason]];
    },
  },
  {
    id: "ikamati",
    title: "Ikamati Residence Management",
    kind: "Illustrative workflow demo",
    summary: "Try the residence reservation, maintenance, and document request flows.",
    exercise: "Review a request",
    note: "The residence queues and records are fictional. The source link opens the project’s Flask backend.",
    label: "Request type",
    choices: ["Reserve a room", "Report a broken light", "Request a residence certificate"],
    repo: "ikamati_apis",
    run(index) {
      const requests = [
        ["Reservation pending", "Room allocation", "Confirm eligibility and room assignment."],
        ["Maintenance ticket opened", "Facilities team", "Inspect the reported issue and mark the repair complete."],
        ["Document under review", "Residence office", "Verify residency and issue the certificate."],
      ];
      const [heading, queue, action] = requests[index];
      return [heading, ["Assigned queue", queue], ["Next step", action]];
    },
  },
  {
    id: "yadra",
    title: "Yadra Company Evaluation",
    kind: "Synthetic review demo",
    summary: "Compare how different customer ratings affect a company’s average review score.",
    exercise: "Calculate a sample rating",
    note: "The company and reviews are fictional. The browser calculates the average across three criteria.",
    label: "Example review",
    choices: ["Excellent service", "Uneven experience", "Poor communication"],
    repo: "yadra_backend",
    run(index) {
      const scores = [[5, 4, 5], [4, 2, 3], [2, 2, 1]][index];
      const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      return [`${average.toFixed(1)} / 5`, ["Satisfaction", String(scores[0])], ["Staff quality", String(scores[1])], ["Communication", String(scores[2])]];
    },
  },
];
