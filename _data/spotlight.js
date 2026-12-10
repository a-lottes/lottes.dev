// The aSPARK section on the homepage, per language.
// Each point carries a small visual: "gates", "graph" or "checks".
const demo = {
    video: "https://aspark.lottes.dev/assets/video/aspark-demo-voice.mp4",
    poster: "https://aspark.lottes.dev/assets/video/aspark-demo-poster.jpg",
};

module.exports = {
    de: {
        label: "Open Source",
        meta: "MIT-Lizenz",
        title: "aSPARK.",
        titleSoft: "Determinismus für Teams aus Menschen und Agenten.",
        text: "Agenten machen Teams schneller – und machen es schwerer zu sagen, wer was entschieden hat und ob sich ein Ergebnis reproduzieren lässt. aSPARK ist meine offene Antwort darauf.",
        points: [
            {visual: "gates", term: "Gates", text: "Jedes Feature durchläuft fünf Phasen. Nur ein Mensch öffnet die nächste.", hint: "Klicken zum Weiterschalten."},
            {visual: "graph", term: "Nachvollziehbarkeit", text: "Stories, Code, Tests und Releases in einem lokalen Wissensgraphen verknüpft."},
            {visual: "checks", term: "Policy-as-Code", text: "Engineering-Standards werden automatisch geprüft, nicht nur aufgeschrieben.", checks: ["Standards", "Tests", "Doku"]},
        ],
        actions: [
            {label: "aSPARK entdecken", url: "https://aspark.lottes.dev/de/", external: true},
            {label: "Auf GitHub ansehen", url: "https://github.com/a-lottes/aSPARK", ghost: true, external: true},
        ],
        demo: {...demo, title: "Die 100-Sekunden-Demo ansehen", caption: "Ein Feature durch die komplette aSPARK-Schleife"},
    },
    en: {
        label: "Open source",
        meta: "MIT license",
        title: "aSPARK.",
        titleSoft: "Determinism for teams of people and agents.",
        text: "Agents make teams faster – and make it harder to see who decided what, and whether a result can be reproduced. aSPARK is my open-source answer.",
        points: [
            {visual: "gates", term: "Gates", text: "Each feature passes five phases. Only a person can start the next one.", hint: "Click to advance."},
            {visual: "graph", term: "Traceability", text: "Stories, code, tests and releases linked in a local knowledge graph."},
            {visual: "checks", term: "Policy as code", text: "Engineering standards are checked automatically, not just documented.", checks: ["standards", "tests", "docs"]},
        ],
        actions: [
            {label: "Explore aSPARK", url: "https://aspark.lottes.dev/en/", external: true},
            {label: "View on GitHub", url: "https://github.com/a-lottes/aSPARK", ghost: true, external: true},
        ],
        demo: {...demo, title: "Watch the 100-second demo", caption: "One feature through the full aSPARK loop"},
    },
};
