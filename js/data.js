/*
  SHARE Fellowship — all website content lives in this one file.

  HOW TO ADD A NEW YEAR
  1. Copy the whole "2026" block below.
  2. Paste it under it and change "2026" to "2027".
  3. Change the fellows inside it.
  The year button appears on the website by itself. The newest year opens first.

  HOW TO ADD OR CHANGE A FELLOW
  - id:          short name for the link, lowercase, no spaces (e.g. "ana-petrovic")
  - name:        full name
  - photo:       path to a photo, e.g. "images/fellows/2026/ana-petrovic.jpg"
                 (leave "" if there is no photo; the profile then shows text only)
  - from:        city / country or organisation (short)
  - projectTitle: title of the fellowship project
  - bio:         short biography (one or more paragraphs, separate with \n\n)
  - project:     description of the project (one or more paragraphs, separate with \n\n)
  - outputUrl:   link to the final output ("" hides the button)
  - outputLabel: text on the button, e.g. "Read the final report"

  NOTE: everything below is SAMPLE content. Replace it with the real fellows.
*/

window.FELLOWSHIP = {
  years: {
    "2026": {
      intro: "Seven fellows from the Western Balkans spent the year researching and building projects on digital rights, privacy and a free internet.",
      fellows: [
        {
          id: "fellow-1",
          name: "Ana Petrović",
          photo: "",
          from: "Belgrade, Serbia",
          projectTitle: "Mapping public camera surveillance",
          bio: "Ana is a sample fellow. She is a researcher and data journalist who works on technology and public policy.\n\nReplace this text with the real biography.",
          project: "A sample project description. The project maps where smart cameras are installed in public spaces and explains what the law says about them.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        },
        {
          id: "fellow-2",
          name: "Marko Jovanović",
          photo: "",
          from: "Novi Sad, Serbia",
          projectTitle: "A privacy guide for small newsrooms",
          bio: "Marko is a sample fellow. He is a security trainer who helps journalists protect their sources.\n\nReplace this text with the real biography.",
          project: "A sample project description. A practical guide that helps local newsrooms keep their data and their sources safe.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        },
        {
          id: "fellow-3",
          name: "Elma Hadžić",
          photo: "",
          from: "Sarajevo, Bosnia and Herzegovina",
          projectTitle: "Disinformation in local elections",
          bio: "Elma is a sample fellow. She studies online media and political communication.\n\nReplace this text with the real biography.",
          project: "A sample project description. The project tracks false stories shared during local election campaigns and how platforms reacted.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        },
        {
          id: "fellow-4",
          name: "Luka Kovačević",
          photo: "",
          from: "Podgorica, Montenegro",
          projectTitle: "Open data for public procurement",
          bio: "Luka is a sample fellow. He is a software developer who builds civic tech tools.\n\nReplace this text with the real biography.",
          project: "A sample project description. A simple tool that makes public spending data easy to search and compare.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        },
        {
          id: "fellow-5",
          name: "Teuta Berisha",
          photo: "",
          from: "Pristina, Kosovo",
          projectTitle: "AI and the right to know",
          bio: "Teuta is a sample fellow. She is a lawyer focused on human rights and new technology.\n\nReplace this text with the real biography.",
          project: "A sample project description. The project asks how public institutions use automated decisions and what citizens can find out about them.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        },
        {
          id: "fellow-6",
          name: "Stefan Trajkovski",
          photo: "",
          from: "Skopje, North Macedonia",
          projectTitle: "Online safety for young people",
          bio: "Stefan is a sample fellow. He is an educator who runs digital literacy workshops.\n\nReplace this text with the real biography.",
          project: "A sample project description. A set of short lessons that teach teenagers how to stay safe and kind online.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        },
        {
          id: "fellow-7",
          name: "Iva Marić",
          photo: "",
          from: "Zagreb, Croatia",
          projectTitle: "Who owns the media?",
          bio: "Iva is a sample fellow. She is an investigative reporter who covers media freedom.\n\nReplace this text with the real biography.",
          project: "A sample project description. An interactive map of media ownership and the links between outlets and power.\n\nReplace this text with the real project description.",
          outputUrl: "#",
          outputLabel: "See the final output"
        }
      ]
    }

    /* EXAMPLE — remove the slashes and stars to add 2027:
    ,
    "2027": {
      intro: "Text about the 2027 generation.",
      fellows: [
        { id: "new-fellow", name: "New Fellow", photo: "", from: "", projectTitle: "", bio: "", project: "", outputUrl: "", outputLabel: "See the final output" }
      ]
    }
    */
  }
};
