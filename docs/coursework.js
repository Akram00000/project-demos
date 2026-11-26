export const coursework = [
  {
    id: "tabu-scheduling",
    title: "Task Scheduling with Tabu Search",
    kind: "Synthetic optimization demo",
    summary: "Compare a current machine schedule with a candidate task transfer.",
    exercise: "Evaluate a neighborhood move",
    note: "This step illustrates task transfer, tabu status, and makespan. It uses small fictional jobs.",
    label: "Candidate move",
    choices: ["Transfer a 3-unit job", "Transfer a 5-unit job", "Repeat a recently reversed move"],
    run(index) {
      const move = [3, 5, 2][index];
      const before = [13, 7];
      const after = [before[0] - move, before[1] + move];
      const blocked = index === 2;
      return [
        blocked ? "Move blocked by tabu list" : "Legal candidate",
        ["Initial machine loads", before.join(" / ")],
        ["Candidate machine loads", after.join(" / ")],
        ["Makespan", `${Math.max(...before)} → ${blocked ? Math.max(...before) : Math.max(...after)}`],
      ];
    },
  },
  {
    id: "telecrypt",
    title: "TeleCrypt Security Review",
    kind: "Defensive design walkthrough",
    summary: "Review how the application stores messages and protects authentication data.",
    exercise: "Review defensive controls",
    note: "The scenarios explain design controls and verification goals for a fictional messaging system.",
    label: "Control to review",
    choices: ["Local message storage", "Password handling", "Key management"],
    run(index) {
      const controls = [
        ["Protect local data", "Encrypt the local message store and keep its key in the platform’s secure storage.", "Confirm an at-rest database export contains no readable messages."],
        ["Verify passwords on the server", "Use a server-side salted password hash and enforce rate limits.", "Inspect the registration and login flow to confirm that password verification stays server-side."],
        ["Limit the impact of key exposure", "Use a reviewed key agreement protocol with forward secrecy and key rotation.", "Verify that a new session negotiates new session keys."],
      ];
      const [heading, mitigation, verification] = controls[index];
      return [heading, ["Defensive control", mitigation], ["Verification goal", verification]];
    },
  },
  {
    id: "escapeme",
    title: "EscapeMe! Database",
    kind: "Synthetic database demo",
    summary: "Use a sample relationship query to look up rooms, bookings, or team membership.",
    exercise: "Query fictional escape rooms",
    note: "The browser filters or joins a small in-memory dataset to illustrate the project’s relational design.",
    label: "Query",
    choices: ["List rooms with capacity of four or more", "Join bookings to room names", "List members of Team Blue"],
    run(index) {
      const rooms = [{ id: 1, name: "Clock Room", seats: 4 }, { id: 2, name: "Signal Lab", seats: 6 }, { id: 3, name: "Vault", seats: 3 }];
      const bookings = [{ team: "Blue", room: 2 }, { team: "Amber", room: 3 }];
      const members = [{ name: "Sam", team: "Blue" }, { name: "Noor", team: "Blue" }, { name: "Alex", team: "Amber" }];
      const results = [
        rooms.filter(({ seats }) => seats >= 4).map(({ name, seats }) => [name, `${seats} seats`]),
        bookings.map(({ team, room }) => [`Team ${team}`, rooms.find(({ id }) => id === room).name]),
        members.filter(({ team }) => team === "Blue").map(({ name, team }) => [name, `Team ${team}`]),
      ];
      return [`${results[index].length} rows returned`, ...results[index]];
    },
  },
  {
    id: "ecms",
    title: "Electricity Consumption Management",
    kind: "Synthetic analytics demo",
    summary: "Aggregate consumption from sample households to districts and localities.",
    exercise: "Roll up energy use",
    note: "The browser aggregates synthetic readings. The original C++ project compared AVL tree and BST storage.",
    label: "Reporting level",
    choices: ["Households in District A", "Districts in the locality", "All households in the locality"],
    run(index) {
      const readings = [["A", "A-01", 108], ["A", "A-02", 142], ["B", "B-01", 175], ["B", "B-02", 95]];
      const sum = (rows) => rows.reduce((total, [, , usage]) => total + usage, 0);
      const byDistrict = (id) => readings.filter(([district]) => district === id);
      const views = [
        byDistrict("A").map(([, household, usage]) => [household, `${usage} kWh`]),
        ["A", "B"].map((district) => [`District ${district}`, `${sum(byDistrict(district))} kWh`]),
        [["Local total", `${sum(readings)} kWh`]],
      ];
      return ["Monthly consumption", ...views[index]];
    },
  },
  {
    id: "student-performance",
    title: "Student Performance Prediction",
    kind: "Illustrative analytics demo",
    summary: "Compare how example attendance and assessment inputs affect an academic-support flag.",
    exercise: "Inspect a fictional profile",
    note: "The browser uses a simple rule. The original project evaluated several machine-learning models on student records.",
    label: "Student profile",
    choices: ["Steady attendance and strong marks", "Good marks with low attendance", "Low marks and attendance"],
    run(index) {
      const [attendance, marks] = [[.93, .79], [.59, .82], [.61, .49]][index];
      const score = Math.round(100 * (.55 * attendance + .45 * marks));
      return [score < 65 ? "Offer academic support" : "Routine check-in", ["Attendance", `${attendance * 100}%`], ["Sample mark", `${Math.round(marks * 100)}%`], ["Example score", `${score} / 100`]];
    },
  },
];
