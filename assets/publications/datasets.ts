import { PublicationProps } from "../../Interfaces";

const DATASETS: PublicationProps[] = [
  {
    id: "og2021-public-2024",
    authors: "E. Novak, E. Calcina, D. Mladenić, M. Grobelnik",
    title:
      "The news articles reporting on the 2021 Tokyo Olympics data set OG2021 (public)",
    abstract: "The OG2021 corpus contains multilingual news articles that are reporting on the events happening during the 2021 Tokyo Olympics. The data set was created to evaluate the clustering algorithm. The articles were initially acquired via the EventRegistry service, clustered using an online news clustering algorithm, and finally manually inspected and annotated by a single evaluator using translation services to understand the meaning of the articles",
    url: "https://hdl.handle.net/11356/1922",
    reference: "CLARIN.SI repository",
    location: null,
    year: 2024,
    keywords: ["news corpus", "clustering", "evaluation"],
  },
  {
    id: "og2021-research-2024",
    authors: "E. Novak, E. Calcina, D. Mladenić, M. Grobelnik",
    title:
      "The news articles reporting on the 2021 Tokyo Olympics data set OG2021 (research)",
    abstract: "The OG2021 corpus contains multilingual news articles that are reporting on the events happening during the 2021 Tokyo Olympics. The data set was created to evaluate the clustering algorithm. The articles were initially acquired via the EventRegistry service, clustered using an online news clustering algorithm, and finally manually inspected and annotated by a single evaluator using translation services to understand the meaning of the articles",
    url: "https://hdl.handle.net/11356/1921",
    reference: "CLARIN.SI repository",
    location: null,
    year: 2024,
    keywords: ["news corpus", "clustering", "evaluation"],
  },
  {
    id: "oswn-1-0-2023",
    authors:
      "J. Čibej, L. Terčon, S. Krek, A. Repar, E. Novak, P. Gantar, I. Kosem, Š. Arhar Holdt, K. Dobrovoljc, A. Berginc, I. Hvala, D. Klement, M. Kolenc, A. Močnik, T. Munda, D. Pavlas, A. Pečan, A. Poljak, D. Sečnik, J. Šešet, J. Štumberger, T. Toličič, L. Trpin",
    title: "Open Slovene WordNet OSWN 1.0",
    abstract: "Open Slovene WordNet (OSWN) is derived from Open English WordNet (https://en-word.net/), which itself is derived from Princeton WordNet by the Open English WordNet Community.",
    url: "https://hdl.handle.net/11356/1888",
    reference: "CLARIN.SI repository",
    location: null,
    year: 2023,
    keywords: ["wordnet", "synonyms", "semantic lexicon", "synsets"],
  },
  {
    id: "sloatomic-2020-2022",
    authors: "A. Mladenić Grobelnik, E. Novak, D. Mladenić, M. Grobelnik",
    title: "Slovene Translation of the ATOMIC 2020 data set SloATOMIC 2020",
    abstract: "The SloATOMIC 2020 corpus contains the Slovene translations of the ATOMIC 2020 data set, a commonsense knowledge graph with 1.33M everyday inferential knowledge tuples about entities and events. The translations were acquired using the DeepL translation service, where a selection of about 10k examples was also manually inspected and appropriately fixed. The corpus consists of 1.331.114 examples distributed across the train, validation, and test data sets. The corpus was created as part of work package 4 of the Slovene in the Digital Environment project.",
    url: "https://hdl.handle.net/11356/1724",
    reference: "CLARIN.SI repository",
    location: null,
    year: 2022,
    keywords: ["commonsense reasoning", "knowledge graph"],
  },
];

export default DATASETS;
