import type { TopicCopy } from './types';

export const en: TopicCopy = {
  contents: 'On this page',
  more: 'Keep reading',
  home: {
    documentTitle: 'Free, offline novel writing software',
    description: 'garret is a free, open source writing studio for novelists. Manuscript, characters, research, and revisions in one place, offline and without an account.',
    kinds: {
      title: 'Start with the book you have in mind.',
      intro: 'Choose a project type when you create a book. It sets up a sensible starting point; the writing is the same everywhere.',
      items: [
        { title: 'Novel', description: 'Parts, chapters, and scenes, with a cast, a story bible, and timelines beside them.' },
        { title: 'Short fiction', description: 'One scene to begin with. Add chapters only if the story asks for them.' },
        { title: 'Nonfiction', description: 'Its own book design, and reference notes where a novel has its bible.' },
        { title: 'Story collection', description: 'Several stories in one book, each with its own title, optional author, and word count.' },
      ],
    },
    deeper: { title: 'Follow a book from idea to export.', intro: 'Three closer looks at the parts of the job that usually end up in separate programs.' },
    questions: { title: 'Good to know before you start.', all: 'Read all questions and answers', ids: ['free', 'ai', 'existing-draft', 'sync', 'ready'] },
    allFeatures: 'See every feature',
  },
  topics: {
    features: {
      label: 'Features',
      documentTitle: 'Features: editor, story bible, revision, EPUB export',
      description: 'Everything in garret: a scene-based editor, story bible, timelines, research, Word review, scene history, book design, EPUB and PDF proofs. All of it free.',
      title: 'Everything in the studio.',
      intro: 'garret covers the whole life of a manuscript, from the first scene to the file you send out. There is no paid tier, so this list is the same for everyone. It describes the desktop app; the Android app has a smaller set.',
      teaser: 'The full list, from the first scene to the finished file.',
      sections: [
        {
          id: 'writing', title: 'Writing',
          text: ['The manuscript is made of scenes. Group them into chapters and parts, or leave them loose until the shape is clear. garret saves as you work.'],
          points: [
            { title: 'Focus mode', description: 'The surrounding tools fade while you type and come back when you move the pointer or press Escape. You can also dim every paragraph except the one you are writing.' },
            { title: 'Typewriter scrolling', description: 'Keep the line you are writing near the middle of the page.' },
            { title: 'A whole chapter at once', description: 'Edit the scenes of a chapter in one continuous view, or read the whole manuscript in order without editing it.' },
            { title: 'A second page beside the first', description: 'Open a scene, a book page, or a bible note as a reference next to the scene you are writing.' },
            { title: 'Find and replace', description: 'Search the manuscript and the bible. Replacing across the whole book saves a snapshot first, so you can go back.' },
            { title: 'Endnotes, figures, and scene breaks', description: 'Add numbered notes, place PNG or JPEG pictures with captions, and mark a break inside a scene.' },
            { title: 'Your kind of page', description: 'Light or dark, three color palettes, serif, sans, or mono type, and the size and line width you like to read.' },
          ],
          shot: { src: '/images/editor-light.png', alt: 'The garret editor with a scene from Alice’s Adventures in Wonderland and the chapter list beside it', caption: 'The editor, with chapters and scenes on the left.' },
        },
        {
          id: 'planning', title: 'Planning and research',
          text: ['Plans sit next to the prose they belong to. Use as much or as little as you like; you can write a whole book without opening any of it.'],
          points: [
            { title: 'Cast', description: 'Characters, places, and points of interest, each with other names, a picture, a summary, and any details you want to track.' },
            { title: 'Story bible', description: 'Documents and folders for your world, rules, and background.' },
            { title: 'Timelines', description: 'Events on tracks, linked to scenes and characters, with your own calendar if the story needs one.' },
            { title: 'Outline and cards', description: 'See the whole book as a table or as cards, with synopses and word counts, and move things around.' },
            { title: 'Research', description: 'Keep copies of your source files inside the book and link them to the passage they support.' },
            { title: 'Series and universes', description: 'Group books in your library. Each book keeps its own cast and bible.' },
          ],
          link: { page: 'plan', label: 'Planning a novel in garret' },
        },
        {
          id: 'revision', title: 'Revision',
          text: ['A second draft needs a memory. garret keeps earlier versions of each scene and lets you plan what to fix next.'],
          points: [
            { title: 'Scene history', description: 'Compare an earlier version with the current text, word by word, and restore it if it was better.' },
            { title: 'Snapshots', description: 'Name a moment before a big change and return the whole manuscript to it later.' },
            { title: 'Comments', description: 'Attach a note to a passage and resolve it when it is settled.' },
            { title: 'Passes and tasks', description: 'Write down what needs work and group it into rounds, such as dialogue or continuity.' },
            { title: 'Revision states', description: 'Mark a scene, chapter, or part as outline, draft, revising, or done.' },
            { title: 'Word review', description: 'Send a scene to your editor as a Word file with Track Changes on, then decide on each change in garret.' },
          ],
          shot: { src: '/images/revision.png', alt: 'The revision state panel in garret with Outline, Draft, Revising, and Done, above a revision plan with passes and tasks', caption: 'Where a scene stands, and what is left to do.' },
          link: { page: 'editor', label: 'Working with an editor in Word' },
        },
        {
          id: 'reports', title: 'Numbers and reports',
          text: ['All of this is worked out on your computer from your saved text. Nothing is sent anywhere.'],
          points: [
            { title: 'Statistics', description: 'Words, sentences, and paragraphs for a scene, a chapter, a part, or the book, plus your longest and shortest scenes. Save them as CSV or JSON.' },
            { title: 'Daily goal', description: 'Set a number of words that suits you. Only typed words count; pasting does not.' },
            { title: 'Craft reports', description: 'Find repeated words and phrases, unmatched quotation marks, and terms from your own watchlist.' },
            { title: 'Consistency checks', description: 'See cast entries that share an alias, entries you never tagged in a scene, and research that has gone missing.' },
            { title: 'Writing sessions', description: 'Off until you start recording. Then see minutes, net words, and, if you want them, streaks and a forecast.' },
          ],
          shot: { src: '/images/statistics.png', alt: 'The Statistics panel in garret with word, sentence, and paragraph counts for a scene, chapter, part, and manuscript', caption: 'Statistics for the open scene and the whole book.' },
        },
        {
          id: 'publishing', title: 'Publishing',
          text: ['Set up the book once and export it in the format the next person needs.'],
          points: [
            { title: 'Formats', description: 'EPUB, Word, and Markdown on every desktop system, and PDF proofs on Linux and Windows.' },
            { title: 'Book design', description: 'Page size, margins, body font, chapter ornaments, drop caps, and where each chapter starts on the page.' },
            { title: 'Front and back matter', description: 'Dedication, foreword, acknowledgements, afterword, and references.' },
            { title: 'Pen names', description: 'Keep several, with biography, imprint, and rights, and choose one for each book.' },
          ],
          link: { page: 'publish', label: 'From manuscript to EPUB and PDF proof' },
        },
        {
          id: 'ownership', title: 'Ownership and recovery',
          text: ['Each book is a file on your disk, with its pictures and research in folders beside it. garret gives you more than one way back to your work.'],
          points: [
            { title: 'Encrypted archives', description: 'One file holding the complete book, which you make by hand and check with your recovery key.' },
            { title: 'Recovery points', description: 'A local copy to return to. It does not help if you lose the computer.' },
            { title: 'Readable folder', description: 'Your text as ordinary Markdown files that other programs can open. Changes you make there can be compared and taken back into the book. This folder is not encrypted.' },
            { title: 'Salvage', description: 'Tools that recover what they can from a damaged book and report what they could not.' },
            { title: 'PIN lock', description: 'On Linux and Windows, hide the app when you step away. It does not encrypt your files.' },
          ],
          link: { page: 'guide', hash: 'backup', label: 'Keep a safe copy' },
        },
        {
          id: 'phone', title: 'On your phone',
          text: ['The Android app has a library and a scene editor, so you can write away from your desk. Books travel between desktop and phone as encrypted archives that you export and import yourself. There is no automatic sync. Uninstalling the app or clearing its data deletes its books, so keep an archive somewhere else.'],
          link: { page: 'guide', hash: 'android', label: 'Read the Android steps' },
        },
      ],
    },
    plan: {
      label: 'Plan a novel',
      documentTitle: 'Plan a novel: story bible, cast, and timeline',
      description: 'Plan a novel next to the manuscript: character profiles, a story bible, scene synopses, research, and timelines with your own calendar. Free and offline.',
      title: 'Plan beside the pages.',
      intro: 'Notes about a novel tend to scatter: a spreadsheet for dates, a folder of character sheets, a document nobody has opened since March. In garret they live in the book, one click from the scene they describe.',
      teaser: 'Cast, story bible, timelines, and research, kept next to the scenes they describe.',
      sections: [
        {
          id: 'start', title: 'You do not have to plan first',
          text: [
            'A new novel opens on a manuscript, not a questionnaire. If you find the story by writing it, start writing, and add a cast entry on the day you forget somebody’s eye color.',
            'If you prefer to outline, create the parts, chapters, and scenes first and give each one a synopsis. Both ways end up in the same place.',
          ],
        },
        {
          id: 'cast', title: 'Keep track of who is who',
          text: [
            'The cast holds characters, places, and points of interest. Every entry can have other names, a picture, a short summary, and details you name yourself: role, age, the scar on the left hand.',
            'garret can underline cast names in your prose. Point at one to see its entry without leaving the sentence.',
          ],
          shot: { src: '/images/cast.png', alt: 'The garret cast panel open on Jonathan Harker, with other names, a summary, role, and relationship, beside a scene from Dracula', caption: 'A cast entry beside the scene. The character notes are sample material.' },
        },
        {
          id: 'appearances', title: 'See who appears where',
          text: ['Tag the characters and places in a scene and garret builds a map of the book: who is present in each chapter, and every scene a person appears in. It is a quick way to notice that someone important has been missing for a hundred pages. You do the tagging, so the map shows what you marked, not a guess from the text.'],
          shot: { src: '/images/appearances.png', alt: 'The Who appears where panel in garret listing characters and places for each scene of Dracula', caption: 'Who appears where, from your own tags.' },
        },
        {
          id: 'bible', title: 'Build a story bible',
          text: [
            'The bible is a set of documents and folders inside the book. Use it for the rules of magic, the layout of the house, the slang your sailors use, or the list of things you must not contradict.',
            'It uses the same editor as the manuscript, shows up in search, and stays out of your exports. Open a bible note as a reference and it sits beside the scene while you write.',
          ],
        },
        {
          id: 'outline', title: 'Look at the whole shape',
          text: ['Write a synopsis for a scene or chapter, then step back. The book overview lists everything in a table with type, revision state, word count, and synopsis. The cards view shows the same scenes as cards under their chapters. Move a scene in either one and the manuscript follows.'],
          shot: { src: '/images/outline.png', alt: 'The Book overview in garret, a table of parts, chapters, and scenes from Pride and Prejudice with word counts and synopses', caption: 'The book overview, with a synopsis for each scene.' },
        },
        {
          id: 'timeline', title: 'Put events in order',
          text: ['A timeline has tracks for people and plot threads. Events can last a moment or a while, carry a note, and link to the scene where they happen, so you can jump from the event to the page.'],
          points: [
            { title: 'Your own calendar', description: 'Name the months, set their length and season, and add eras. Useful for a fantasy world, and for a story told in days since the crash.' },
            { title: 'Branches', description: 'Fork the timeline to try another course of events, and mark the one you are writing.' },
          ],
          shot: { src: '/images/timeline.png', alt: 'A garret timeline for Dracula with tracks for Jonathan Harker, Count Dracula, and business, and events along each track', caption: 'Two characters and a plot thread on one timeline.' },
        },
        {
          id: 'research', title: 'Keep the sources',
          text: ['Import a copy of a photo, a PDF, or a saved article and it is stored with the book, with a source note and a citation. Link it to a passage, a character, or a bible entry, so that later you can tell where a fact came from. Complete backups include these files.'],
        },
        {
          id: 'series', title: 'Write more than one book',
          text: ['Group books into a series, and series into a universe, then filter your library by them. Each book keeps its own cast and bible; they are not shared between books.'],
          link: { page: 'guide', hash: 'book', label: 'Create your first book' },
        },
      ],
    },
    editor: {
      label: 'Work with an editor',
      documentTitle: 'Work with an editor: Word Track Changes and comments',
      description: 'Send a scene to your editor as a Word file with Track Changes on, bring the edits back, and accept or reject each one. Your editor does not need garret.',
      title: 'Your editor can stay in Word.',
      intro: 'Editors work in Word, with Track Changes and comments. garret does not ask them to change that. You send a Word file, they mark it up, and the changes come back as proposals you decide on.',
      teaser: 'Send a Word file, get tracked changes back, and decide on each one.',
      sections: [
        {
          id: 'round-trip', title: 'How a review goes',
          text: ['A review covers one scene at a time, which keeps each decision close to the text it changes.'],
          steps: [
            'Open the scene and prepare a review copy. garret shows you which names and comments will go into the file before you save it.',
            'Send the Word file. Track Changes is already switched on.',
            'Your editor changes the text and leaves comments in Word, then sends the file back.',
            'Open the returned file in garret and read the preview. Say who each reviewer is.',
            'Accept or reject each change. Comments arrive as a discussion next to it.',
          ],
          shot: { src: '/images/review.png', alt: 'The Review proposals panel in garret, listing pending proposals by reviewer and date beside a scene from Pride and Prejudice', caption: 'Pending proposals, each with its reviewer and date.' },
          link: { page: 'guide', hash: 'next', label: 'See the exact menu steps' },
        },
        {
          id: 'your-decision', title: 'Nothing changes until you say so',
          text: [
            'The returned file never replaces your manuscript. Suggestions wait as proposals, and a change you reject leaves your sentence as it was.',
            'If you have rewritten a passage while the file was away, garret marks the conflict instead of guessing. You can reject that change, but it cannot be applied on top of text it was not written for. Changes garret cannot read are refused and the manuscript stays as it is.',
          ],
        },
        {
          id: 'whole-manuscript', title: 'Sending the whole manuscript',
          text: [
            'For a read of the complete book, export it to Word. You get one document with your chapters as headings.',
            'That export goes one way. Tracked changes made in a full manuscript do not come back as proposals; importing it creates a separate book and tells you what was left out. Use a review copy for scenes where you want to decide change by change.',
          ],
        },
        {
          id: 'own-comments', title: 'Your own notes',
          text: ['You can be your own first editor. Attach a comment to a passage, resolve it when the problem is gone, and bring it back if it was not. Resolved comments are kept, out of sight, until you ask for them.'],
          shot: { src: '/images/comments.png', alt: 'A comment attached to a selected passage of Pride and Prejudice in garret', caption: 'A note attached to the passage it is about. Sample material.' },
        },
        {
          id: 'passes', title: 'Turn notes into a plan',
          text: ['An editorial letter is easier to face as a list. Write the work down as tasks, on a scene or on the whole book, and group them into passes: structure first, then dialogue, then commas. Opening a task takes you to the scene it is about.'],
        },
        {
          id: 'history', title: 'Keep what you cut',
          text: ['Earlier versions of each scene stay in its history. Compare one with the current text and restore it if the cut was a mistake. Before a large revision, take a named snapshot of the whole manuscript. Keep a separate backup as well; history lives inside the book.'],
          shot: { src: '/images/history.png', alt: 'Scene history in garret comparing an earlier version of the opening of Alice’s Adventures in Wonderland with the current text', caption: 'An earlier version compared with the scene as it is now.' },
        },
      ],
    },
    publish: {
      label: 'Publish a book',
      documentTitle: 'From manuscript to EPUB, Word, and PDF proof',
      description: 'Design and export your book with garret: EPUB with cover and contents, Word, Markdown, and PDF proofs, with page sizes, ornaments, and pen names.',
      title: 'From manuscript to book.',
      intro: 'When the draft is ready to leave the house, garret can lay it out, show it to you, and write the file. You can do this as often as you like while you are still writing.',
      teaser: 'Design the pages, check them, and export EPUB, Word, or a PDF proof.',
      sections: [
        {
          id: 'formats', title: 'Choose the file you need',
          text: [],
          points: [
            { title: 'EPUB', description: 'For e-readers and ebook stores. Includes a title page, contents, and your front cover.' },
            { title: 'Word (.docx)', description: 'For agents, editors, and publishers who ask for a document.' },
            { title: 'PDF proof', description: 'For reading the book as pages, or giving it to a first reader. Available on Linux and Windows.' },
            { title: 'Markdown', description: 'Plain text that will open in anything, now and in twenty years.' },
          ],
        },
        {
          id: 'preview', title: 'See it before you save it',
          text: ['EPUB and PDF open as a preview beside your prose. You can put the page in an e-reader or tablet frame and let the preview refresh when you stop typing. The frame is an approximation: every e-reader sets a page its own way.'],
          shot: { src: '/images/epub.png', alt: 'The EPUB preview in garret beside a scene from Pride and Prejudice, with the title page and contents', caption: 'The EPUB preview beside the manuscript.' },
        },
        {
          id: 'design', title: 'Design the pages',
          text: ['Start from the fiction or nonfiction preset and change what you want. You can save a design and use it in the next book of a series.'],
          points: [
            { title: 'Page size', description: '5 x 8, digest, trade (6 x 9), and large, along with US Letter, A4, A5, and B5.' },
            { title: 'Margins', description: 'Inner, outer, top, and bottom, in millimeters or inches.' },
            { title: 'Chapter openings', description: 'Start at the top of the page, a third of the way down, or halfway. Add a drop cap or one of seven ornaments.' },
            { title: 'Type', description: 'New fiction designs start with Crimson Pro, which comes with garret. In an EPUB, the reader’s own device settings have the last word.' },
          ],
          shot: { src: '/images/pdf.png', alt: 'The PDF proof in garret at trade size, showing the title page of Pride and Prejudice beside the manuscript', caption: 'A PDF proof at trade size.' },
        },
        {
          id: 'pages', title: 'Add the other pages',
          text: ['Write a dedication, a foreword, acknowledgements, an afterword, or references as pages of their own. They are placed before or after the story and counted separately from it. Add front and back covers and garret tells you whether the image has enough pixels for the page size you chose. The EPUB includes the front cover only.'],
        },
        {
          id: 'pen-names', title: 'Keep your names apart',
          text: [
            'If you write under more than one name, each pen name has its own biography, imprint, and rights statement. A book keeps the details it was given, so editing a pen name later does not change a book that is already out.',
            'Before an export, garret checks the book for your other pen names and stops if it finds one. It only knows the names you have told it about. Location and camera details are removed from pictures in exported files.',
          ],
        },
        {
          id: 'limits', title: 'What garret leaves to others',
          text: ['The PDF is a proof, not a file for a printer: it has no bleed or spreads, and the right edge of the text is ragged. garret does not upload to stores and does not check their rules, so run your EPUB through the store’s own preview before you publish.'],
          link: { page: 'guide', hash: 'next', label: 'See the export steps' },
        },
      ],
    },
  },
  faq: {
    label: 'Questions',
    documentTitle: 'Questions about cost, privacy, AI, sync, and export',
    description: 'Is garret free? Does it work offline, use AI, sync, or open Word files? Short answers about cost, privacy, platforms, backups, and export.',
    title: 'Questions, answered plainly.',
    intro: 'What writers tend to ask before they trust a program with a novel.',
    groups: [
      {
        id: 'basics', title: 'The basics',
        questions: [
          { id: 'free', question: 'Is garret really free?', answer: ['Yes. Every feature is free, with no trial, subscription, or paid version. garret is free software under the GPL, so anyone can read and change the source. If you want to support the work you can leave a tip, but nothing depends on it.'] },
          { id: 'offline', question: 'Do I need an internet connection or an account?', answer: ['Neither. Once it is installed, garret works offline. On Windows, the first installation may need to download Microsoft’s WebView2 component if your computer does not have it.'] },
          { id: 'platforms', question: 'Which devices does it run on?', answer: ['Linux, Windows (Intel, AMD, and ARM), macOS (Apple Silicon and Intel), and Android. There is no version for iPhone, iPad, or ChromeOS.'], link: { page: 'downloads', label: 'Choose a download' } },
          { id: 'languages', question: 'Which languages does the app speak?', answer: ['The interface is available in English and German. You can switch on desktop in the preferences; on Android it follows your device.'] },
          { id: 'ready', question: 'Is it ready for a real book?', answer: ['garret is an early alpha and it changes quickly. Keep a separate backup and make a fresh one before each update. If you are unsure, start with a copy of one chapter.'], link: { page: 'guide', hash: 'backup', label: 'How to keep a backup' } },
          { id: 'only-novels', question: 'Is it only for novels?', answer: ['No. You can also start a book as short fiction, nonfiction, or a story collection. The tools lean toward fiction.'] },
        ],
      },
      {
        id: 'your-work', title: 'Your work and your privacy',
        questions: [
          { id: 'ai', question: 'Does garret use AI, or train on my writing?', answer: ['No. garret has no AI features, and it does not upload your manuscript. Reports on repeated words and the like are simple checks that run on your own computer.'] },
          { id: 'where', question: 'Where are my books stored?', answer: ['On your own disk, in Documents/Books unless you choose another folder. Each book is a file, with its pictures and research in folders beside it.'] },
          { id: 'encrypted', question: 'Are my books encrypted?', answer: ['The book you are working on is not. Encrypted archives are separate copies that you make yourself. The optional PIN lock on Linux and Windows hides the app on screen; it does not encrypt files. If others can reach your disk, use your system’s disk encryption.'] },
          { id: 'sync', question: 'Does it sync between my computer and phone?', answer: ['Not automatically. You move a book by exporting an encrypted archive on one device and importing it on the other. The import is a separate copy; garret does not merge the two, so decide which one you are writing in.'], link: { page: 'guide', hash: 'android', label: 'Moving a book to Android' } },
          { id: 'cloud-folder', question: 'Can I keep my book in Dropbox, OneDrive, or iCloud?', answer: ['Keep the working book outside synced folders. A sync program can copy a book halfway through a save. A synced folder is a good place for encrypted archives.'] },
          { id: 'lost-key', question: 'What happens if I lose my recovery key?', answer: ['You cannot open the archives made with it, and nobody can recover them for you. Keep a second copy of the key somewhere away from the archives.'] },
        ],
      },
      {
        id: 'moving', title: 'Moving in and out',
        questions: [
          { id: 'existing-draft', question: 'Can I bring a draft I have already started?', answer: ['Yes, from a Word or Markdown file. Your headings become parts, chapters, and scenes. garret makes a new book, leaves your file alone, and tells you about anything it could not carry over. If you write in another program, export Word or Markdown from it first.'], link: { page: 'guide', hash: 'import', label: 'How importing works' } },
          { id: 'leave', question: 'Can I get my writing out again?', answer: ['Yes. Export to Markdown, Word, or EPUB at any time. You can also keep a readable folder of Markdown files beside the book, so your text can be read without garret.'] },
          { id: 'editor-needs', question: 'Does my editor need garret?', answer: ['No. They work in Word with Track Changes and comments, and you bring their changes back.'], link: { page: 'editor', label: 'How a Word review works' } },
          { id: 'print-pdf', question: 'Can I make a PDF for print?', answer: ['You can make a PDF proof on Linux and Windows, to read or to share. It is not a print-ready file. For print, take the Word export to a layout program or a designer.'], link: { page: 'publish', label: 'Formats and book design' } },
        ],
      },
      {
        id: 'help', title: 'Help',
        questions: [
          { id: 'antivirus', question: 'Why does Windows or macOS warn me about the download?', answer: ['The Windows installer can set off SmartScreen, and the macOS builds are not notarized by Apple. The downloads page explains what you will see and how to check that your file is the one we published.'], link: { page: 'downloads', label: 'Installation and verification' } },
          { id: 'problem', question: 'Something went wrong. Where do I ask?', answer: ['Use Report a problem at the bottom of this page, or send an email. Include your garret version, your system, and what you were doing. Please leave out personal details and manuscript text, because reports on GitHub are public.'] },
        ],
      },
    ],
  },
};
