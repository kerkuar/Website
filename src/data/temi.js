// I quattro dossier. Ogni capitolo: titolo, paragrafi, link [testo, indirizzo o chiave].
export const temi = {
  europa: {
    colore: 'intonaco', foto: '/img/magazzino.jpg', video: ['6etZ7nZOHf4', 'EqvWfIskYI0', '3qdijkK8zXI'], saggi: ['mismeasured', 'machine-and-the-brakes', 'suez-without-sequel', 'back-office-of-reparations'], poi: 'sapere',
    it: {
      nome: 'Europa e Stati Uniti', h1: 'Chi l’ha detto che l’Europa ha perso?', descr: 'Economia, riarmo, sanzioni e clima: storie sul rapporto fra Europa e Stati Uniti.',
      lead: 'Da due anni a Bruxelles si parla di declino. Con questa parola si chiede di tagliare le regole e le ferie, e di trattare l’ospedale pubblico come un peso. Prima di accettarla conviene guardare chi tiene il conto.',
      alt: 'Interno di un magazzino Amazon in Texas',
      capitoli: [
        ['Due magazzinieri, la stessa età', ['Immagina due colleghi: uno lavora in Tennessee, l’altro vicino a Lipsia. Stessa azienda, stesso lettore di codici, dieci ore al giorno sul cemento. L’americano guadagna di più. Se devi scommettere su chi arriverà a 75 anni, però, conviene puntare sull’altro.', 'Il divario di produttività con gli Stati Uniti esiste, e si allarga proprio dove si decide il futuro, dalle piattaforme digitali ai chip per l’intelligenza artificiale. Ma dice quanto si produce in un’ora. Di quanto e come si vive non dice niente.'], [['Leggi «Mismeasured», in inglese', 'saggio:mismeasured']]],
        ['Un comizio, un anno prima della guerra', ['Nel maggio del 1913 Jean Jaurès parla a una folla fuori Parigi contro la leva di tre anni. Non era un pacifista: aveva scritto un libro su come difendere la Francia. Voleva un esercito che rispondesse ai cittadini, e una porta aperta alla diplomazia. Lo uccisero tre giorni prima che la Germania dichiarasse guerra alla Francia.', 'Oggi l’Europa si riarma, e la minaccia russa è reale. La domanda di Jaurès vale ancora: chi può fermare la macchina, una volta accesa?'], [['Leggi «The Machine and the Brakes», in inglese', 'saggio:machine-and-the-brakes']]],
        ['193 miliardi che nessuno tocca', ['A Bruxelles una società finanziaria custodisce la maggior parte dei soldi russi congelati. L’Europa non li ha restituiti e non li ha nemmeno spesi per l’Ucraina. Li ha lasciati lì, e quella via di mezzo è diventata la sua politica.', 'Quando nel 2026 Spagna, Italia e Francia hanno negato le basi o lo spazio aereo per colpire l’Iran, è successa una cosa simile: un no netto, e nessuna proposta dopo.'], [['«The Back Office of Reparations», in inglese', 'saggio:back-office-of-reparations'], ['«A Suez Without a Sequel», in inglese', 'saggio:suez-without-sequel']]],
        ['Una regola del 1995', ['Alle conferenze dell’ONU sul clima la maggioranza non può decidere: basta che qualcuno si opponga. Nel 1995 i lobbisti americani del petrolio e dell’auto passavano bigliettini ai delegati sauditi e kuwaitiani mentre si discuteva del voto. Quella regola non è mai stata approvata, e ogni vertice riparte da lì.'], [['Guarda il video', 'yt:3qdijkK8zXI']]],
      ],
      fai: ['La prossima volta che senti un numero', 'Chiediti chi l’ha scelto, che cosa lascia fuori e chi ci guadagna se ci credi. Se trovi una risposta strana, scrivila: può diventare un video.', [['Racconta una storia', 'scrivi']]],
    },
    en: {
      nome: 'Europe and the United States', h1: 'Who says Europe has lost?', descr: 'Economics, rearmament, sanctions and climate: stories about Europe and the United States.',
      lead: 'For two years Brussels has talked about decline. The word is used to argue for cutting rules and holidays, and for treating public hospitals as dead weight. Before accepting it, look at who is keeping score.',
      alt: 'Inside an Amazon warehouse in Texas',
      capitoli: [
        ['Two warehouse workers, the same age', ['Picture two colleagues: one works in Tennessee, the other near Leipzig. Same company, same scanner, ten hours a day on concrete. The American earns more. If you had to bet on who reaches 75, though, you’d pick the other man.', 'The productivity gap with the United States is real, and it is widening where the future gets decided, from digital platforms to AI chips. But it tells you what gets made in an hour. It says nothing about how long people live, or how well.'], [['Read “Mismeasured”', 'saggio:mismeasured']]],
        ['A rally, one year before the war', ['In May 1913 Jean Jaurès speaks to a crowd outside Paris against three-year military service. He was no pacifist: he had written a book on how to defend France. He wanted an army that answered to citizens, and a door left open to diplomacy. He was killed three days before Germany declared war on France.', 'Europe is rearming again, and the Russian threat is real. Jaurès’s question still stands: who can stop the machine once it is running?'], [['Read “The Machine and the Brakes”', 'saggio:machine-and-the-brakes']]],
        ['€193 billion nobody touches', ['A financial company in Brussels holds most of Russia’s frozen money. Europe hasn’t given it back, and hasn’t spent it on Ukraine either. It left the money there, and that halfway house became its policy.', 'Something similar happened in 2026, when Spain, Italy and France refused bases or airspace for strikes on Iran: a clear no, and no proposal after it.'], [['Read “The Back Office of Reparations”', 'saggio:back-office-of-reparations'], ['Read “A Suez Without a Sequel”', 'saggio:suez-without-sequel']]],
        ['A rule from 1995', ['At UN climate talks the majority can’t decide: one objection can be enough. In 1995 American oil and car lobbyists passed notes to Saudi and Kuwaiti delegates while the voting rule was being discussed. The rule was never adopted, and every summit starts again from there.'], [['Watch the video', 'yt:3qdijkK8zXI']]],
      ],
      fai: ['Next time you hear a number', 'Ask who chose it, what it leaves out and who gains if you believe it. If the answer is odd, write it down and send it: it could become a video.', [['Tell a story', 'scrivi']]],
    },
  },
  sapere: {
    colore: 'notte', foto: '/img/piazza.jpg', video: ['vJf8npwiVLE', '_hVjTrw5APc'], saggi: ['cause-bavaglio'], poi: 'organizzarsi', strumento: 'foia',
    it: {
      nome: 'Il diritto di sapere', h1: 'Chi tace non paga', descr: 'Accesso ai documenti pubblici, trasparenza e cause bavaglio. Con uno strumento per scrivere una richiesta FOIA.',
      lead: 'In Italia chiunque può chiedere un documento pubblico, dal 2016. Trenta uffici giudiziari su 168 non hanno nemmeno risposto. Chi chiede, intanto, a volte si ritrova una querela.',
      alt: 'Ombrelli arancioni bucati in Piazza Capranica, a Roma',
      capitoli: [
        ['Dieci anni di FOIA', ['Il decreto che ha portato in Italia il FOIA è del 2016. Un ufficio ha trenta giorni per rispondere e deve motivare ogni rifiuto. Per chi non risponde la legge non prevede una sanzione precisa, e non tutti gli uffici si affrettano.', 'Nel dicembre 2026 la coalizione Foia4Italy ha portato alla Camera un report con i casi raccolti e cinque proposte. La prima: che anche il silenzio abbia un costo.'], [['Leggi il report', 'https://www.foia4italy.it/report-dieci-anni-dopo/'], ['Ascolta l’intervista su Radio Radicale', 'https://www.radioradicale.it/scheda/806864/intervista-ad-andi-shehu-sulla-solidita-dellaccesso-civico-generalizzato']]],
        ['L’ombrello bucato', ['Una causa bavaglio, in inglese SLAPP, serve a far tacere chi parla di una questione pubblica: un giornalista, un comitato, chi ha scritto un post. Può bastare la richiesta di danni, anche quando il giudice poi dà torto a chi l’ha fatta.', 'L’Europa ha approvato una direttiva nel 2024. Il decreto italiano, approvato a ottobre e in vigore dall’8 novembre 2026, vale solo per le cause civili che toccano più di un paese. La querela per diffamazione resta fuori. Per questo il 22 ottobre abbiamo aperto degli ombrelli pieni di buchi.'], [['La campagna', 'https://www.thegoodlobby.it/ombrello-bucato-non-protegge-slapp/'], ['Firma la petizione', 'https://actionnetwork.org/petitions/parlare-non-deve-costare-un-processo/'], ['L’articolo su L’Espresso', 'https://lespresso.it/c/politica/2026/8/16/cause-bavaglio-querele-provesi-direttiva-ue/64062']], 'bavaglio'],
        ['Un paragrafo di Microsoft', ['Quanta acqua consuma un data center? Una legge europea dice che si deve sapere. Poi la Commissione ha scritto i dettagli, e nei dettagli c’è una clausola che tiene tutto riservato. Microsoft l’aveva suggerita due mesi prima, quasi con le stesse parole. L’hanno scoperto dei giornalisti, chiedendo i documenti.'], [['Guarda il video', 'yt:vJf8npwiVLE'], ['L’inchiesta di Investigate Europe, in inglese', 'https://www.investigate-europe.eu/posts/big-tech-data-centres-secrecy-eu-law-environment-footprint']]],
      ],
      fai: ['Ti hanno risposto male?', 'O non ti hanno risposto affatto. Raccontalo: che cosa hai chiesto, a chi, quando. I casi raccolti servono a chiedere una legge migliore.', [['Scrivi com’è andata', 'scrivi']]],
    },
    en: {
      nome: 'The right to know', h1: 'Silence costs nothing', descr: 'Access to public documents, transparency and gagging lawsuits in Italy and Europe.',
      lead: 'Since 2016 anyone in Italy can ask for a public document. Thirty courts out of 168 didn’t even reply. Meanwhile, the people asking questions sometimes end up being sued.',
      alt: 'Orange umbrellas full of holes in Piazza Capranica, Rome',
      capitoli: [
        ['Ten years of freedom of information', ['Italy got its freedom of information law in 2016. An office has thirty days to reply and must give reasons for any refusal. It sets no clear penalty for not replying, and not every office hurries.', 'In December 2026 the Foia4Italy coalition took a report to parliament, with the cases it has collected and five proposals. The first: silence should have a cost too.'], [['Read the report, in Italian', 'https://www.foia4italy.it/report-dieci-anni-dopo/'], ['Listen on Radio Radicale, in Italian', 'https://www.radioradicale.it/scheda/806864/intervista-ad-andi-shehu-sulla-solidita-dellaccesso-civico-generalizzato']]],
        ['The umbrella full of holes', ['A gagging lawsuit, or SLAPP, is meant to silence someone who speaks on a public issue: a journalist, a residents’ group, a person who wrote a post. The claim for damages can be enough, even when the judge later rejects it.', 'Europe passed a directive in 2024. The Italian decree, approved in October and in force since 8 November 2026, only covers civil cases that touch more than one country. Defamation is a crime in Italy, and criminal complaints are left out. That is why we opened umbrellas full of holes on 22 October.'], [['The campaign, in Italian', 'https://www.thegoodlobby.it/ombrello-bucato-non-protegge-slapp/'], ['Sign the petition', 'https://actionnetwork.org/petitions/parlare-non-deve-costare-un-processo/'], ['The article in L’Espresso', 'https://lespresso.it/c/politica/2026/8/16/cause-bavaglio-querele-provesi-direttiva-ue/64062']], 'bavaglio'],
        ['A paragraph from Microsoft', ['How much water does a data centre use? A European law says we should know. Then the Commission wrote the details, and the details include a clause that keeps everything confidential. Microsoft had suggested it two months earlier, in nearly the same words. Journalists found out by asking for the documents.'], [['Watch the video', 'yt:vJf8npwiVLE'], ['The Investigate Europe story', 'https://www.investigate-europe.eu/posts/big-tech-data-centres-secrecy-eu-law-environment-footprint']]],
      ],
      fai: ['Did they stonewall you?', 'Tell us what you asked for, who you asked and when. Every documented case helps make the argument for a better law.', [['Write what happened', 'scrivi']]],
    },
  },
  organizzarsi: {
    colore: 'cielo', foto: '/img/ombrelli.jpg', video: ['mWwcoUOSuVA', 'GcL6KIR0RkY', 'ru0Y9Q4Ujhc'], saggi: [], poi: 'albania', strumento: 'domande',
    it: {
      nome: 'Organizzarsi', h1: 'E il giorno dopo il corteo?', descr: 'Proteste, sindacati, campagne: storie di persone che si sono organizzate, e cinque domande per cominciare.',
      lead: 'In piazza scopri chi è con te. Poi bisogna decidere insieme, trovare chi ha il potere di dire sì e tornare da lui finché non lo dice. Queste sono storie di chi ci ha provato.',
      alt: 'Ombrelli arancioni con cartellini, in piazza',
      capitoli: [
        ['Berlino: ventiquattro in una stanza per dieci', ['Nel 2021 il personale degli ospedali pubblici tratta per avere più colleghi a ogni turno. La direzione dice che nella stanza ci stanno in dieci. Loro arrivano in ventiquattro. Perfino il sindacato obietta che non si fa così.', 'Accanto, in una mensa chiusa per lo sciopero, aspettano i delegati eletti da ogni reparto. Quando la direzione dice qualcosa sulla terapia intensiva, un’infermiera va di là e chiede a chi ci lavora. L’accordo finale l’hanno votato i delegati.'], [['Guarda il video', 'yt:mWwcoUOSuVA']]],
        ['Serbia: due anni di assemblee', ['Nel novembre 2024 a Novi Sad crolla la pensilina di una stazione e muoiono sedici persone. Gli studenti occupano le facoltà e decidono in assemblea, dove ogni voto vale uno. Vanno avanti per due anni, nonostante la repressione. Il 25 ottobre 2026 la loro lista vince le elezioni.'], [['Guarda il video', 'yt:GcL6KIR0RkY']]],
        ['Barcellona: la chiave di riserva', ['Quando i contratti d’affitto non vengono rinnovati, sul pianerottolo spariscono le persone a cui lasciavi la chiave. In un palazzo di Carrer de Tarragona ne hanno parlato in ascensore, si sono iscritti a un sindacato degli inquilini e hanno appeso gli striscioni ai balconi. Dieci contratti sono stati prorogati di tre anni.'], [['Guarda il video', 'yt:ru0Y9Q4Ujhc']]],
      ],
      fai: ['Trova gli altri', 'A Milano è nato un gruppo di volontari di The Good Lobby. Se vuoi portare un laboratorio dove vivi, scrivi chi ci sarebbe e che cosa vorreste cambiare.', [['Entra in un gruppo', 'https://www.thegoodlobby.it/diventa-volontario-di-the-good-lobby/'], ['Porta un laboratorio', 'scrivi']]],
    },
    en: {
      nome: 'Organising', h1: 'What happens the day after the march?', descr: 'Protests, unions, campaigns: stories of people who organised, and five questions to start with.',
      lead: 'A march is where you find out who is with you. Then you have to decide things together, find the person who can say yes, and keep going back until they do. These are stories of people who tried.',
      alt: 'Orange umbrellas with labels in a square',
      capitoli: [
        ['Berlin: twenty-four in a room for ten', ['In 2021 public hospital staff are bargaining for more colleagues on every shift. Management says the room fits ten. They bring twenty-four. Even their own union objects that it isn’t done.', 'Next door, in a cafeteria closed by the strike, sit delegates elected by every ward. When management claims something about intensive care, a nurse walks over and asks the people who work there. The delegates voted the final deal through.'], [['Watch the video', 'yt:mWwcoUOSuVA']]],
        ['Serbia: two years of assemblies', ['In November 2024 a station canopy collapses in Novi Sad and sixteen people die. Students occupy their faculties and decide things in assemblies where every vote counts the same. They keep it up for two years, despite repression. On 25 October 2026 their list wins the election.'], [['Watch the video', 'yt:GcL6KIR0RkY']]],
        ['Barcelona: the spare key', ['When leases aren’t renewed, the people who kept your spare key disappear from the landing. In one building on Carrer de Tarragona they talked about it in the lift, joined a tenants’ union and hung banners from the balconies. Ten contracts were extended by three years.'], [['Watch the video', 'yt:ru0Y9Q4Ujhc']]],
      ],
      fai: ['Find the others', 'A group of The Good Lobby volunteers has started in Milan. If you’d like a workshop where you live, say who would come and what you’d want to change.', [['Join a group, in Italian', 'https://www.thegoodlobby.it/diventa-volontario-di-the-good-lobby/'], ['Bring a workshop', 'scrivi']]],
    },
  },
  albania: {
    colore: 'rosa', foto: '/img/laguna.jpg', video: ['9IrEWuGk2Fk'], saggi: ['il-pellicano-e-il-fenicottero', 'the-pelican-and-the-flamingo', 'forbidden-island', 'the-returns'], poi: 'europa',
    it: {
      nome: 'Albania', h1: 'L’Europa vista da una laguna', descr: 'La laguna di Narta, l’isola di Sazan, il campo di Gjadër: l’Albania come posto da cui guardare l’Europa.',
      lead: 'Un’isola promessa alla famiglia di un presidente, un campo per migranti in una vecchia base aerea, una folla con i fenicotteri gonfiabili. In Albania si vede da vicino che cosa fa l’Europa appena fuori dai suoi confini, e che cosa risponde chi ci abita.',
      alt: 'Fenicotteri nella laguna di Narta, in Albania',
      capitoli: [
        ['Narta: una recinzione nella sabbia', ['A fine maggio 2026 i bulldozer aprono strade in un’area protetta sulla costa di Valona. Lì, e sull’isola di Sazan, è previsto un grande complesso di lusso legato a Jared Kushner e Ivanka Trump. Pochi giorni dopo, migliaia di persone sfilano a Tirana con i fenicotteri gonfiabili.', 'Lo slogan all’inizio è «L’Albania non è in vendita». Poi la piazza rifiuta tutti i partiti insieme, e un paese che per trent’anni ha guardato all’Occidente comincia a mettere condizioni.'], [['Leggi «Il pellicano e il fenicottero»', 'saggio:il-pellicano-e-il-fenicottero'], ['«The Forbidden Island», in inglese', 'saggio:forbidden-island']]],
        ['Gjadër: la prova generale', ['Durante la dittatura gli aerei da guerra stavano nascosti dentro la montagna. Nell’ottobre 2024 l’Italia ci ha aperto un centro di detenzione per chi viene fermato nel Mediterraneo. Per quello che si era proposto ha funzionato poco, ed è costato molto.', 'Il 17 giugno 2026 il Parlamento europeo ha approvato un regolamento che permette centri per i rimpatri fuori dai confini dell’Unione.'], [['Leggi «The Returns», in inglese', 'saggio:the-returns']]],
        ['Dopo Gjadër, il Ruanda', ['A novembre cinque governi europei hanno annunciato un centro in Ruanda per persone che non riescono a rimpatriare. Israele aveva già mandato lì migliaia di persone. L’agenzia ONU per i rifugiati ne contò sette rimaste.'], [['Guarda il video', 'yt:9IrEWuGk2Fk']]],
      ],
      fai: ['C’è una Narta anche dove vivi?', 'Una spiaggia, un parco, una piazza che qualcuno sta per chiudere. Racconta che cosa succede e chi si sta muovendo.', [['Racconta una storia', 'scrivi']]],
    },
    en: {
      nome: 'Albania', h1: 'Europe, seen from a lagoon', descr: 'The Narta lagoon, Sazan island, the camp in Gjadër: Albania as a place to look at Europe from.',
      lead: 'An island promised to a president’s family, a migrant camp on an old airbase, a crowd with inflatable flamingos. From Albania you can see up close what Europe does just outside its borders, and what the people who live there say back.',
      alt: 'Flamingos in the Narta lagoon, Albania',
      capitoli: [
        ['Narta: a fence in the sand', ['In late May 2026 bulldozers cut roads through a protected area on the coast near Vlora. A big luxury complex linked to Jared Kushner and Ivanka Trump is planned there and on Sazan island. Days later, thousands march through Tirana with inflatable flamingos.', 'The slogan at first is “Albania is not for sale”. Then the crowd rejects every party at once, and a country that spent thirty years looking West starts to set conditions.'], [['Read “The Pelican and the Flamingo”', 'saggio:the-pelican-and-the-flamingo'], ['Read “The Forbidden Island”', 'saggio:forbidden-island']]],
        ['Gjadër: the dress rehearsal', ['Under the dictatorship, fighter jets were hidden inside the mountain. In October 2024 Italy opened a detention centre there for people stopped in the Mediterranean. It did little of what it was meant to do, and cost a great deal.', 'On 17 June 2026 the European Parliament approved a regulation that allows return centres outside the Union’s borders.'], [['Read “The Returns”', 'saggio:the-returns']]],
        ['After Gjadër, Rwanda', ['In November five European governments announced a centre in Rwanda for people they can’t deport. Israel had already sent thousands there. The UN refugee agency counted seven who stayed.'], [['Watch the video', 'yt:9IrEWuGk2Fk']]],
      ],
      fai: ['Is there a Narta where you live?', 'A beach, a park, a square someone is about to fence off. Tell us what is happening and who is doing something about it.', [['Tell a story', 'scrivi']]],
    },
  },
};
