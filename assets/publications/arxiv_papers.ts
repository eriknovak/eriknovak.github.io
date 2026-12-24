import { PublicationProps } from "../../Interfaces";

const ARXIV_PAPERS: PublicationProps[] = [
  {
    id: "olympics-news-dataset-2025",
    abstract: "In this paper, we introduce a dataset of multilingual news articles covering the 2021 Tokyo Olympics. A total of 10,940 news articles were gathered from 1,918 different publishers, covering 1,350 sub-events of the 2021 Olympics, and published between July 1, 2021, and August 14, 2021. These articles are written in nine languages from different language families and in different scripts. To create the dataset, the raw news articles were first retrieved via a service that collects and analyzes news articles. Then, the articles were grouped using an online clustering algorithm, with each group containing articles reporting on the same sub-event. Finally, the groups were manually annotated and evaluated. The development of this dataset aims to provide a resource for evaluating the performance of multilingual news clustering algorithms, for which limited datasets are available. It can also be used to analyze the dynamics and events of the 2021 Tokyo Olympics from different perspectives. The dataset is available in CSV format and can be accessed from the CLARIN.SI repository.",
    authors: "E. Novak, E. Calcina, D. Mladenić, M. Grobelnik",
    title: "The 2021 Tokyo Olympics Multilingual News Article Dataset",
    url: "https://arxiv.org/abs/2502.06648",
    reference: "arXiv:2502.06648",
    location: null,
    year: 2025,
    doi: "10.48550/arXiv.2502.06648",
    keywords: ["Dataset", "Multilingual", "Event Clusters", "News articles", "Automatic annotation", "Manual annotation"],
  },
  {
    id: "ai-learning-companion-2021",
    abstract: "Artificial Intelligence (AI) in Education has great potential for building more personalised curricula, as well as democratising education worldwide and creating a Renaissance of new ways of teaching and learning. We believe this is a crucial moment for setting the foundations of AI in education in the beginning of this Fourth Industrial Revolution. This report aims to synthesize how AI might change (and is already changing) how we learn, as well as what technological features are crucial for these AI systems in education, with the end goal of starting this pressing dialogue of how the future of AI in education should unfold, engaging policy makers, engineers, researchers and obviously, teachers and learners.",
    authors: "M. Perez-Ortiz, E. Novak, S. Bulathwela, J. Shawe-Taylor",
    title:
      "An AI-based Learning Companion Promoting Lifelong Learning Opportunities for All",
    url: "https://arxiv.org/abs/2112.01242",
    reference: "arXiv:2112.01242",
    location: null,
    year: 2021,
    doi: "10.48550/arXiv.2112.01242",
    keywords: ["education", "lifelong learning", "AI", "personalization"],
  },
  {
    id: "peek-dataset-2021",
    abstract: "In this work, we release a large and novel dataset of learners engaging with educational videos in-the-wild. The dataset, named Personalised Educational Engagement with Knowledge Topics (PEEK), is one of the first publicly available datasets that address personalised educational engagement. In the PEEK dataset, educational video lectures have been associated with Wikipedia concepts related to the material of the lecture, thus providing a humanly intuitive taxonomy. Towards this goal, we 1) construct a novel dataset from a popular video lecture repository, 2) identify a set of benchmark algorithms to model engagement, and 3) run extensive experimentation on the PEEK dataset to demonstrate its value. Our experiments with the dataset show promise in building powerful informational recommender systems.",
    authors:
      "S. Bulathwela, M. Perez-Ortiz, E. Novak, E. Yilmaz, J. Shawe-Taylor",
    title:
      "PEEK: A Large Dataset of Learner Engagement with Educational Videos",
    url: "https://arxiv.org/abs/2109.03154",
    reference: "arXiv:2109.03154",
    location: null,
    year: 2021,
    doi: "10.48550/arXiv.2109.03154",
    keywords: ["Personalization", "Recommender systems", "Information extraction", "Interactive learning environments"],
  },
];

export default ARXIV_PAPERS;
