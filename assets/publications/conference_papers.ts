import { PublicationProps } from "../../Interfaces";

const CONFERENCE_PAPERS: PublicationProps[] = [
  {
    id: "ohdsi-prepare-poster-2026",
    authors:
      "E. Calcina, E. Novak, L. Pepa, M. G. Ceravolo, the PREPARE Project Group",
    title:
      "An Iterative Annotation Pipeline for Building Clinical Datasets and Training Information Extraction Models: The PREPARE Project",
    url: "https://www.ohdsi-europe.org/images/symposium-2026/posters/34_abstract.pdf",
    reference: "7th European OHDSI Symposium (poster)",
    location: "Rotterdam",
    year: 2026,
    keywords: [
      "clinical NLP",
      "information extraction",
      "annotation",
      "PREPARE",
    ],
    pdf: "https://www.ohdsi-europe.org/images/symposium-2026/posters/34_abstract.pdf",
  },
  {
    id: "biomedical-relation-extraction-2026",
    authors: "N. Shpanko, E. Calcina, E. Novak",
    title: "Biomedical Relation Extraction: What Lies Between the Entities?",
    url: "https://aile3.ijs.si/dunja/SiKDD2026/Papers/IS_2026_paper__112.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2026)",
    location: "Ljubljana",
    year: 2026,
    keywords: ["relation extraction", "biomedical", "GLiNER", "NLP"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2026/Papers/IS_2026_paper__112.pdf",
  },
  {
    id: "gliner-label-descriptions-2026",
    authors: "A. Sittar, E. Novak, E. Calcina",
    title:
      "The Effect of Label Only vs. Label Plus Description: Comparing GLiNER1 and GLiNER2 for Clinical Entity Recognition Across Five Languages",
    url: "https://aile3.ijs.si/dunja/SiKDD2026/Papers/IS_2026_paper__114.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2026)",
    location: "Ljubljana",
    year: 2026,
    keywords: ["NER", "clinical NLP", "multilingual", "GLiNER"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2026/Papers/IS_2026_paper__114.pdf",
  },
  {
    id: "gliner-data-efficiency-2026",
    authors: "N. Kokalj, E. Calcina, A. Sittar, E. Novak",
    title:
      "Data Efficiency of GLiNER: A Multilingual and Multi-Scale Learning Curve Study",
    url: "https://aile3.ijs.si/dunja/SiKDD2026/Papers/IS_2026_paper__118.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2026)",
    location: "Ljubljana",
    year: 2026,
    keywords: ["NER", "clinical NLP", "learning curves", "GLiNER"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2026/Papers/IS_2026_paper__118.pdf",
  },
  {
    id: "semantic-prompting-ner-2025",
    authors: "E. Calcina, E. Novak, D. Mladenić",
    title:
      "Semantic Prompting for Large Language Models in Biomedical Named Entity Recognition",
    url: "https://aile3.ijs.si/dunja/SiKDD2025/Papers/IS2024_-_SIKDD_2025_paper_3.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2025)",
    location: "Ljubljana",
    year: 2025,
    keywords: ["NER", "LLM", "biomedical", "NLP"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2025/Papers/IS2024_-_SIKDD_2025_paper_3.pdf",
  },
  {
    id: "ohdsi-llm-pipeline-poster-2025",
    authors:
      "E. Calcina, T. Meterc, N. Shpanko, L. Spindari, E. Lindner, L. Hoogendam, H. Slijper, R. Selles, E. Novak",
    title:
      "An Iterative LLM-based Pipeline for Extracting Clinical Data from Medical Records",
    url: "https://www.ohdsi-europe.org/events-past-events-symposium-2025#acc-posters",
    reference: "OHDSI Europe Symposium (poster)",
    location: "Hasselt",
    year: 2025,
    keywords: ["clinical NLP", "LLM", "information extraction", "PREPARE"],
  },
  {
    id: "synthetic-medical-data-2024",
    authors: "L. Dolinar, E. Calcina, E. Novak",
    title: "Generating Non-English Synthetic Medical Data Sets",
    url: "https://aile3.ijs.si/dunja/SiKDD2024/Papers/IS2024_-_SIKDD_2024_paper_4.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2024)",
    location: "Ljubljana",
    year: 2024,
    doi: "10.70314/is.2024.sikdd.4",
    keywords: ["synthetic data", "medical data", "NLP"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2024/Papers/IS2024_-_SIKDD_2024_paper_4.pdf",
  },
  {
    id: "local-world-models-2024",
    authors: "M. D. Longar, E. Novak, M. Grobelnik",
    title: "Creating Local World Models using LLMs",
    url: "https://aile3.ijs.si/dunja/SiKDD2024/Papers/IS2024_-_SIKDD_2024_paper_22.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2024)",
    location: "Ljubljana",
    year: 2024,
    doi: "10.70314/is.2024.sikdd.22",
    keywords: ["LLM", "world models", "knowledge representation"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2024/Papers/IS2024_-_SIKDD_2024_paper_22.pdf",
  },
  {
    id: "kg-extraction-llm-2024",
    authors: "K. Gillani, K. Kenda, E. Novak, D. Mladenić",
    title: "Knowledge graph Extraction from Textual data using LLM",
    url: "https://aile3.ijs.si/dunja/SiKDD2024/Papers/IS2024_-_SIKDD_2024_paper_15.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2024)",
    location: "Ljubljana",
    year: 2024,
    doi: "10.70314/is.2024.sikdd.15",
    keywords: ["knowledge graphs", "LLM", "information extraction", "NLP"],
    pdf: "https://aile3.ijs.si/dunja/SiKDD2024/Papers/IS2024_-_SIKDD_2024_paper_15.pdf",
  },
  {
    id: "slomet-2022",
    authors: "A. Mladenić Grobelnik, E. Novak, D. Mladenić, M. Grobelnik",
    title: "SLOmet - Slovenian Commonsense Description",
    url: "https://ailab.ijs.si/dunja/SiKDD2022/Papers/SiKDD2022_paper_5674.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2022)",
    location: "Ljubljana",
    year: 2022,
    keywords: ["commonsense", "knowledge base", "Slovenian", "NLP"],
    pdf: "https://ailab.ijs.si/dunja/SiKDD2022/Papers/SiKDD2022_paper_5674.pdf",
  },
  {
    id: "song-artists-similarity-2022",
    authors: "E. Calcina, E. Novak",
    title: "Measuring the Similarity of Song Artists using Topic Modelling",
    url: "https://ailab.ijs.si/dunja/SiKDD2022/Papers/SiKDD2022_paper_5269.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2022)",
    location: "Ljubljana",
    year: 2022,
    keywords: ["topic modeling", "music", "similarity", "NLP"],
    pdf: "https://ailab.ijs.si/dunja/SiKDD2022/Papers/SiKDD2022_paper_5269.pdf",
  },
  {
    id: "film-text-generation-2022",
    authors: "S. Korenič Tratnik, E. Novak",
    title:
      "Automatically Generating Text from Film Material - A Comparison of Three Models",
    url: "https://ailab.ijs.si/dunja/SiKDD2022/Papers/SiKDD2022_paper_4772.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2022)",
    location: "Ljubljana",
    year: 2022,
    keywords: ["text generation", "video captioning", "multimodal", "NLP"],
    pdf: "https://ailab.ijs.si/dunja/SiKDD2022/Papers/SiKDD2022_paper_4772.pdf",
  },
  {
    id: "aml-screening-2022",
    authors: "F. Koprivec, G. Kržmanc, M. Škrjanc, K. Kenda, E. Novak",
    title: "Screening Tool for Anti-money Laundering Supervision",
    url: "https://link.springer.com/chapter/10.1007/978-3-030-94590-9_13",
    reference: "Big Data and Artificial Intelligence in Digital Finance",
    location: null,
    year: 2022,
    keywords: ["anti-money laundering", "fintech", "anomaly detection"],
    doi: "10.1007/978-3-030-94590-9_13",
    pages: "233-251",
    publisher: "Springer",
    chapter: true,
  },
  {
    id: "news-stream-clustering-2021",
    authors: "E. Novak",
    title: "News Stream Clustering using Multilingual Language Models",
    url: "https://ailab.ijs.si/dunja/SiKDD2021/Papers/Novak.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2021)",
    location: "Ljubljana",
    year: 2021,
    keywords: ["news clustering", "multilingual", "language models", "NLP"],
    pdf: "https://ailab.ijs.si/dunja/SiKDD2021/Papers/Novak.pdf",
  },
  {
    id: "oer-learning-pathways-2020",
    authors: "A. S. Sunar, E. Novak, D. Mladenić",
    title: "Users' Learning Pathways on Cross-site Open Educational Resources",
    url: "https://www.scitepress.org/Link.aspx?doi=10.5220/0009391600840095",
    reference:
      "Proceedings of the 12th International Conference on Computer Supported Education - Volume 2: CSEDU",
    location: null,
    year: 2020,
    keywords: ["education", "learning analytics", "OER", "user behavior"],
    doi: "10.5220/0009391600840095",
    pages: "84-95",
    publisher: "SciTePress",
  },
  {
    id: "legal-semantic-enrichment-2019",
    authors: "M. B. Massri, S. Brezec, E. Novak, K. Kenda",
    title: "Semantic Enrichment and Analysis of Legal Domain Documents",
    url: "http://ailab.ijs.si/dunja/SiKDD2019/Papers/Besher_Final.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2019)",
    location: "Ljubljana",
    year: 2019,
    keywords: ["legal NLP", "semantic analysis", "document analysis", "NLP"],
    pdf: "http://ailab.ijs.si/dunja/SiKDD2019/Papers/Besher_Final.pdf",
  },
  {
    id: "legal-doc-embeddings-2019",
    authors: "S. Kralj, Ž. Urbančič, E. Novak, K. Kenda",
    title: "Document Embedding Models on Environmental Legal Documents",
    url: "http://ailab.ijs.si/dunja/SiKDD2019/Papers/Kralj_Urbancic_Final.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2019)",
    location: "Ljubljana",
    year: 2019,
    keywords: ["document embeddings", "legal NLP", "environmental", "NLP"],
    pdf: "http://ailab.ijs.si/dunja/SiKDD2019/Papers/Kralj_Urbancic_Final.pdf",
  },
  {
    id: "oer-preferences-2019",
    authors: "A. S. Sunar, E. Novak, J. Urbančič, D. Mladenić",
    title:
      "Preferences of Users on Cross-Site OER Recommendations: Stay or Leave?",
    url: "http://ailab.ijs.si/dunja/SiKDD2019/Papers/Sunar_Final.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2019)",
    location: "Ljubljana",
    year: 2019,
    keywords: ["recommender systems", "OER", "user preferences", "education"],
    pdf: "http://ailab.ijs.si/dunja/SiKDD2019/Papers/Sunar_Final.pdf",
  },
  {
    id: "multimodal-data-nlp-2018",
    authors: "E. Novak, J. Urbančič, M. Jenko",
    title: "Preparing Multi-Modal Data for Natural Language Processing",
    url: "http://ailab.ijs.si/dunja/SiKDD2018/Papers/NovakErik.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2018)",
    location: "Ljubljana",
    year: 2018,
    keywords: ["multimodal", "data preparation", "NLP"],
    pdf: "http://ailab.ijs.si/dunja/SiKDD2018/Papers/NovakErik.pdf",
  },
  {
    id: "skill-demand-supply-2017",
    authors: "E. Novak, I. Novalija",
    title: "Connecting Professional Skill Demand with Supply",
    url: "http://ailab.ijs.si/dunja/SiKDD2017/Papers/Novak_Skill.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2017)",
    location: "Ljubljana",
    year: 2017,
    keywords: ["skills", "labor market", "matching", "data analysis"],
    pdf: "http://ailab.ijs.si/dunja/SiKDD2017/Papers/Novak_Skill.pdf",
  },
  {
    id: "videolectures-analysis-2016",
    authors: "E. Novak, I. Novalija",
    title: "Visual and Statistical Analysis of VideoLectures.NET",
    url: "http://ailab.ijs.si/dunja/SiKDD2016/Papers/Novak_VLN.pdf",
    reference:
      "Proceedings of the Slovenian Conference on Data Mining and Data Warehouses (SiKDD 2016)",
    location: "Ljubljana",
    year: 2016,
    keywords: ["data visualization", "video lectures", "statistical analysis"],
    pdf: "http://ailab.ijs.si/dunja/SiKDD2016/Papers/Novak_VLN.pdf",
  },
  {
    id: "qminer-2014",
    authors:
      "B. Fortuna, J. Rupnik, J. Brank, C. Fortuna, V. Jovanoski, M. Karlovčec, B. Kažič, K. Kenda, G. Leban, A. Muhič, E. Novak, J. Novljan, M. Papler, L. Rei, B. Sovdat, L. Stopar, M. Grobelnik, D. Mladenić",
    title:
      "QMiner: Data Analytics Platform for Processing Streams of Structured and Unstructured Data",
    url: "https://www.semanticscholar.org/paper/bf024b09b494cc9d8d59a2dff8975bf8eec9aac5",
    reference: "Workshop on Software Engineering for Machine Learning, NeurIPS",
    location: null,
    year: 2014,
    keywords: ["data analytics", "stream processing", "machine learning"],
  },
];

export default CONFERENCE_PAPERS;
